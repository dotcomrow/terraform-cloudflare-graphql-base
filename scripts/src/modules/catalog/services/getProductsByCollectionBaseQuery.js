import getProductsBaseQuery from './getProductsBaseQuery.js';

export const getProductsByCollectionBaseQuery = (collectionId, env) => {
  const query = getProductsBaseQuery(env);
  query
    .leftJoin('product_collection')
    .on('product_collection.product_id', '=', 'product.product_id')
    .and('product_collection.collection_id', '=', collectionId);

  query.andWhere('product_collection.collection_id', '=', collectionId);
  return query;
};
