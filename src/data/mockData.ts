import { CustomerCredit, OrderItem, OrderType, PriceItem, StockItem } from '../models/allocation';

const orderTypes: OrderType[] = ['EMERGENCY', 'OVERDUE', 'DAILY'];
const itemIds = ['BOX-A', 'BOX-B', 'BOX-C', 'BOX-D', 'BOX-E'];
const warehouseIds = ['WH-001', 'WH-002', 'WH-003', 'WH-004', 'WH-000'];
const supplierIds = ['SP-001', 'SP-002', 'SP-003', 'SP-004', 'SP-000'];

const padNumber = (value: number, size = 4): string => String(value).padStart(size, '0');

const createDate = (index: number): string => {
  const date = new Date(2025, 0, 1);
  date.setDate(date.getDate() + (index % 90));
  return date.toISOString().slice(0, 10);
};

export const initialOrders: OrderItem[] = Array.from({ length: 500 }, (_, index) => {
  const runningNo = index + 1;
  const orderNo = Math.ceil(runningNo / 2);
  const itemId = itemIds[index % itemIds.length];
  const type = orderTypes[index % orderTypes.length];

  return {
    id: `ORDER-ROW-${padNumber(runningNo)}`,
    orderId: `ORDER-${padNumber(orderNo)}`,
    subOrderId: `ORDER-${padNumber(orderNo)}-${padNumber((index % 2) + 1, 3)}`,
    itemId,
    warehouseId: warehouseIds[index % warehouseIds.length],
    supplierId: supplierIds[(index + 1) % supplierIds.length],
    requestQuantity: 20 + ((index * 7) % 280),
    type,
    createDate: createDate(index),
    customerId: `CT-${padNumber((index % 80) + 1)}`,
    remark: index % 17 === 0 ? 'Special for VIP' : '',
  };
});

export const initialStocks: StockItem[] = itemIds.flatMap((itemId, itemIndex) => {
  return warehouseIds.filter((id) => id !== 'WH-000').flatMap((warehouseId, warehouseIndex) => {
    return supplierIds.filter((id) => id !== 'SP-000').map((supplierId, supplierIndex) => ({
      id: `${itemId}-${warehouseId}-${supplierId}`,
      itemId,
      warehouseId,
      supplierId,
      availableQuantity: 700 + (itemIndex * 90) + (warehouseIndex * 60) + (supplierIndex * 35),
    }));
  });
});

export const initialPrices: PriceItem[] = itemIds.flatMap((itemId, itemIndex) => {
  return supplierIds.filter((id) => id !== 'SP-000').map((supplierId, supplierIndex) => ({
    id: `${itemId}-${supplierId}`,
    itemId,
    supplierId,
    price: 80 + (itemIndex * 12) + (supplierIndex * 7.35),
  }));
});

export const initialCustomerCredits: CustomerCredit[] = Array.from({ length: 80 }, (_, index) => ({
  customerId: `CT-${padNumber(index + 1)}`,
  creditLimit: 30000 + ((index % 10) * 6500),
  usedCredit: (index % 5) * 1800,
}));
