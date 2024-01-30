import {select} from '../../../evershop/postgres-query-builder/index.js';

export const getCollectionsBaseQuery = (env) => {
  const query = select(env)
  .limit(0, 1000).from('collection');

  return query;
};
