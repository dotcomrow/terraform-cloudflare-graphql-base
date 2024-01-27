import {select} from '../../../evershop/postgres-query-builder/index.js';

export const getCustomerGroupsBaseQuery = () => {
  const query = select().from('customer_group');

  return query;
};
