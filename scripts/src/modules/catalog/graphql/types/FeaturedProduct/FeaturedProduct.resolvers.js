import {node} from '../../../../../evershop/postgres-query-builder/index.js';
import {select} from '../../../../../evershop/postgres-query-builder/index.js';
import camelCase from '../../../../../evershop/util/camelCase.js';
import getConfig from '../../../../../evershop/util/getConfig.js';
import pool from '../../../../../evershop/db/connection.js';

export default {
  Query: {
    featuredProducts: async (root, { limit = 4 }, env) => {
      const query = select(env, 'product.product_id')
        .select(env, 'product.sku')
        .select(env,'product.price')
        .select(env,'product_description.product_description_id')
        .select(env,'product_description.name')
        .select(env,'product_description.url_key')
        .select(env,'product.image')
        .select(env,'SUM(cart_item.qty)', 'soldQty')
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
      query.where('product.status', '=', 1);
      query.andWhere('product.visibility', '=', 1);
      if (getConfig('catalog.showOutOfStockProduct', false) === false) {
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
        'product_description.product_description_id'
      );
      query.orderBy('SUM(cart_item.qty)', 'desc');
      query.limit(0, parseInt(limit, 10));
      const products = await query.execute(pool);
      return products.map((product) => camelCase(product));
    }
  }
};
