import { OrderType } from '../models/allocation';

export const WAREHOUSE_ALL = 'WH-000';
export const SUPPLIER_ALL = 'SP-000';

export const ORDER_TYPE_PRIORITY: OrderType[] = ['EMERGENCY', 'OVERDUE', 'DAILY'];

export const ORDER_TYPE_PRICE_RATE: Record<OrderType, number> = {
  EMERGENCY: 1.25,
  OVERDUE: 1,
  DAILY: 0.9,
};
