import {select} from '../../../evershop/postgres-query-builder/index.js';

export const getCategoriesBaseQuery = (env) => {
  const query = select(env).from('category');
  query
    .leftJoin('category_description')
    .on(
      'category_description.category_description_category_id',
      '=',
      'category.category_id'
    );

  return query;
};
