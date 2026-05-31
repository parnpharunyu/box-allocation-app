import { ORDER_TYPE_PRIORITY, SUPPLIER_ALL, WAREHOUSE_ALL } from '../constants/allocation';
import { AllocationResult, CustomerCredit, OrderItem, PriceItem, StockItem } from '../models/allocation';
import { bankersRound } from '../utils/bankersRound';
import { calculateUnitPrice } from '../utils/calculateUnitPrice';

type AllocationData = {
  orders: OrderItem[];
  stocks: StockItem[];
  prices: PriceItem[];
  customers: CustomerCredit[];
};

type AllocationResponse = {
  results: AllocationResult[];
  stocks: StockItem[];
  customers: CustomerCredit[];
};

const cloneStocks = (stocks: StockItem[]): StockItem[] => {
  return stocks.map((stock) => {
    return { ...stock };
  });
};

const cloneCustomers = (customers: CustomerCredit[]): CustomerCredit[] => {
  return customers.map((customer) => {
    return { ...customer };
  });
};

const getPrice = (prices: PriceItem[], order: OrderItem, supplierId: string): number => {
  const price = prices.find((item) => {
    const isSameItem = item.itemId === order.itemId;
    const isSameSupplier = item.supplierId === supplierId;

    return isSameItem && isSameSupplier;
  });

  return price?.price ?? 0;
};

const getMatchedStocks = (stocks: StockItem[], order: OrderItem, warehouseId: string, supplierId: string): StockItem[] => {
  const matchedStocks = stocks.filter((stock) => {
    const isSameItem = stock.itemId === order.itemId;
    const isMatchedWarehouse = warehouseId === WAREHOUSE_ALL || stock.warehouseId === warehouseId;
    const isMatchedSupplier = supplierId === SUPPLIER_ALL || stock.supplierId === supplierId;

    return isSameItem && isMatchedWarehouse && isMatchedSupplier;
  });

  return matchedStocks.sort((a, b) => {
    return b.availableQuantity - a.availableQuantity;
  });
};

const createResult = (
  order: OrderItem,
  warehouseId: string,
  supplierId: string,
  allocatedQuantity: number,
  unitPrice: number,
  message: string,
): AllocationResult => {
  const totalAmount = bankersRound(allocatedQuantity * unitPrice, 2);
  const status = allocatedQuantity === 0 ? 'FAILED' : allocatedQuantity < order.requestQuantity ? 'PARTIAL' : 'SUCCESS';

  return {
    id: `${order.subOrderId}-${Date.now()}-${Math.random()}`,
    orderId: order.orderId,
    subOrderId: order.subOrderId,
    itemId: order.itemId,
    customerId: order.customerId,
    warehouseId,
    supplierId,
    orderType: order.type,
    requestedQuantity: order.requestQuantity,
    allocatedQuantity,
    unitPrice,
    totalAmount,
    status,
    message,
  };
};

const allocateSingleOrder = (
  order: OrderItem,
  quantity: number,
  warehouseId: string,
  supplierId: string,
  data: AllocationData,
): AllocationResult => {
  const matchedStocks = getMatchedStocks(data.stocks, order, warehouseId, supplierId);
  const customer = data.customers.find((item) => item.customerId === order.customerId);

  if (!customer) {
    return createResult(order, warehouseId, supplierId, 0, 0, 'Customer credit not found');
  }

  if (matchedStocks.length === 0) {
    return createResult(order, warehouseId, supplierId, 0, 0, 'Stock not found');
  }

  let remainingQuantity = Math.min(quantity, order.requestQuantity);
  let allocatedQuantity = 0;
  let totalAmount = 0;
  let lastWarehouseId = warehouseId;
  let lastSupplierId = supplierId;

  for (const stock of matchedStocks) {
    if (remainingQuantity <= 0) break;

    const basePrice = getPrice(data.prices, order, stock.supplierId);
    const unitPrice = calculateUnitPrice(basePrice, order.type);

    if (unitPrice <= 0) continue;

    const availableCredit = bankersRound(customer.creditLimit - customer.usedCredit - totalAmount, 2);
    const quantityByCredit = Math.floor(availableCredit / unitPrice);
    const allocateQuantity = Math.min(remainingQuantity, stock.availableQuantity, quantityByCredit);

    if (allocateQuantity <= 0) break;

    stock.availableQuantity -= allocateQuantity;
    remainingQuantity -= allocateQuantity;
    allocatedQuantity += allocateQuantity;
    totalAmount = bankersRound(totalAmount + allocateQuantity * unitPrice, 2);
    lastWarehouseId = stock.warehouseId;
    lastSupplierId = stock.supplierId;
  }

  customer.usedCredit = bankersRound(customer.usedCredit + totalAmount, 2);

  const unitPrice = allocatedQuantity > 0 ? bankersRound(totalAmount / allocatedQuantity, 2) : 0;
  const message = allocatedQuantity === order.requestQuantity
    ? 'Allocated successfully'
    : allocatedQuantity > 0
      ? 'Allocated partially because stock or credit is not enough'
      : 'Cannot allocate because stock or credit is not enough';

  return createResult(order, lastWarehouseId, lastSupplierId, allocatedQuantity, unitPrice, message);
};

export const allocateOrder = (
  order: OrderItem,
  allocateQuantity: number,
  warehouseId: string,
  supplierId: string,
  data: AllocationData,
): AllocationResponse => {
  const workingStocks = cloneStocks(data.stocks);
  const workingCustomers = cloneCustomers(data.customers);

  const result = allocateSingleOrder(order, allocateQuantity, warehouseId, supplierId, {
    ...data,
    stocks: workingStocks,
    customers: workingCustomers,
  });

  return {
    results: [result],
    stocks: workingStocks,
    customers: workingCustomers,
  };
};

export const autoAllocateOrders = (data: AllocationData): AllocationResponse => {
  const workingStocks = cloneStocks(data.stocks);
  const workingCustomers = cloneCustomers(data.customers);

  const orderedOrders = [...data.orders].sort((a, b) => {
    const priorityA = ORDER_TYPE_PRIORITY.indexOf(a.type);
    const priorityB = ORDER_TYPE_PRIORITY.indexOf(b.type);

    if (priorityA !== priorityB) {
      return priorityA - priorityB;
    }

    const createDateA = new Date(a.createDate).getTime();
    const createDateB = new Date(b.createDate).getTime();

    return createDateA - createDateB;
  });

  const results = orderedOrders.map((order) => {
    return allocateSingleOrder(order, order.requestQuantity, order.warehouseId, order.supplierId, {
      ...data,
      stocks: workingStocks,
      customers: workingCustomers,
    });
  });

  return {
    results,
    stocks: workingStocks,
    customers: workingCustomers,
  };
};
