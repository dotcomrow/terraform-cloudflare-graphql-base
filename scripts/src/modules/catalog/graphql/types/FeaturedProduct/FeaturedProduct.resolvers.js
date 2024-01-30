import {node} from '../../../../../evershop/postgres-query-builder/index.js';
import {select} from '../../../../../evershop/postgres-query-builder/index.js';
import camelCase from '../../../../../evershop/util/camelCase.js';
import getConfig from '../../../../../evershop/util/getConfig.js';
import pool from '../../../../../evershop/db/connection.js';

export default {
  Query: {
    featuredProducts: async (root, { limit = 4 }, env) => {
      const query = select(env, 'product.product_id')
        .select('product.sku')
        .select('product.price')
        .select('product_description.product_description_id')
        .select('product_description.name')
        .select('product_description.url_key')
        .select('product_image.origin_image')
        .select('SUM(cart_item.qty)', 'soldQty')
        .from('product');
      query
        .leftJoin('product_description')
        .on(
          'product.product_id',
          '=',
          'product_description.product_description_product_id'
        );
      query
        .innerJoin('product_inventory')
        .on(
          'product.product_id',
          '=',
          'product_inventory.product_inventory_product_id'
        );
      query
        .leftJoin('cart_item')
        .on('cart_item.product_id', '=', 'product.product_id');

      query
        .leftJoin('product_image')
        .on('product_image.product_image_product_id', '=', 'product.product_id')
        .and('product_image.is_main', '=', true);

      query.where('product.status', '=', true);
      query.andWhere('product.visibility', '=', true);
      const showOOS = await getConfig(env,'catalog', false);
      if (showOOS.showOutOfStockProduct === false) {
        query
          .andWhere('product_inventory.manage_stock', '=', false)
          .addNode(
            node('OR')
              .addLeaf('AND', 'product_inventory.qty', '>', 0)
              .addLeaf('AND', 'product_inventory.stock_availability', '=', true)
          );
      }
      query.groupBy(
        'product.product_id',
        'product_description.product_description_id',
        'product.sku',
        'product.price',
        'product_description.name',
        'product_description.url_key',
        'product_image.origin_image'
      );
      query.orderBy('SUM(cart_item.qty)', 'desc');
      query.limit(0, parseInt(limit, 10));
      const products = await query.execute(pool);
      return products.map((product) => camelCase(product));
    }
  }
};
