import {select} from '../../../evershop/postgres-query-builder/index.js';

export const getCollectionsBaseQuery = () => {
  const query = select().from('collection');

  return query;
};
