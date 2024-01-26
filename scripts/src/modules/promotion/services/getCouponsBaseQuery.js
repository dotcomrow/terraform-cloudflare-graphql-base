import {select} from '../../../evershop/postgres-query-builder/index.js';

export const getCouponsBaseQuery = () => {
  const query = select().from('coupon');

  return query;
};
