export type OrderType = 'EMERGENCY' | 'OVERDUE' | 'DAILY';
export type AllocationStatus = 'SUCCESS' | 'PARTIAL' | 'FAILED';

export type OrderItem = {
  id: string;
  orderId: string;
  subOrderId: string;
  itemId: string;
  warehouseId: string;
  supplierId: string;
  requestQuantity: number;
  type: OrderType;
  createDate: string;
  customerId: string;
  remark?: string;
};

export type StockItem = {
  id: string;
  itemId: string;
  warehouseId: string;
  supplierId: string;
  availableQuantity: number;
};

export type PriceItem = {
  id: string;
  itemId: string;
  supplierId: string;
  price: number;
};

export type CustomerCredit = {
  customerId: string;
  creditLimit: number;
  usedCredit: number;
};

export type AllocationResult = {
  id: string;
  orderId: string;
  subOrderId: string;
  itemId: string;
  customerId: string;
  warehouseId: string;
  supplierId: string;
  orderType: OrderType;
  requestedQuantity: number;
  allocatedQuantity: number;
  unitPrice: number;
  totalAmount: number;
  status: AllocationStatus;
  message: string;
};

export type SearchOrderForm = {
  searchOption?: keyof Pick<OrderItem, 'orderId' | 'subOrderId' | 'itemId' | 'customerId' | 'warehouseId' | 'supplierId' | 'type'>;
  searchText?: string;
};

export type ManualAllocationForm = {
  orderId?: string;
  allocateQuantity?: number;
  warehouseId?: string;
  supplierId?: string;
};
