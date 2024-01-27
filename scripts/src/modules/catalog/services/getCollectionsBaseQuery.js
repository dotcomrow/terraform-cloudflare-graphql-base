import {select} from '../../../evershop/postgres-query-builder/index.js';

export const getCollectionsBaseQuery = (env) => {
  const query = select(env).from('collection');

  return query;
};
