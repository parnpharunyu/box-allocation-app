import { ORDER_TYPE_PRICE_RATE } from '../constants/allocation';
import { OrderType } from '../models/allocation';
import { bankersRound } from './bankersRound';

export const calculateUnitPrice = (basePrice: number, orderType: OrderType): number => {
  const priceRate = ORDER_TYPE_PRICE_RATE[orderType];
  return bankersRound(basePrice * priceRate, 2);
};
