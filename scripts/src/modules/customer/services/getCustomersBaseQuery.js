import {select} from '../../../evershop/postgres-query-builder/index.js';

export const getCustomersBaseQuery = () => {
  const query = select().from('customer');

  return query;
};
