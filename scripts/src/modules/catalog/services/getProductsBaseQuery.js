import {select} from '../../../evershop/postgres-query-builder/index.js';


const getProductsBaseQuery = (env) => {
  const query = select(env);
  query.from('product');
  query.limit(0, 1000);
  query
    .leftJoin('product_description')
    .on(
      'product_description.product_description_product_id',
      '=',
      'product.product_id'
    );
  query
    .innerJoin('product_inventory')
    .on(
      'product_inventory.product_inventory_product_id',
      '=',
      'product.product_id'
    );

  query
    .leftJoin('product_image')
    .on('product_image.product_image_product_id', '=', 'product.product_id')
    .and('product_image.is_main', '=', true);

  return query;
};
export default getProductsBaseQuery;
