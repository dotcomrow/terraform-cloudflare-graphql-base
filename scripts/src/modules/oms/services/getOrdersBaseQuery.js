import {select} from '../../../evershop/postgres-query-builder/index.js';

export const getOrdersBaseQuery = () => {
  const query = select().from('order');

  return query;
};
