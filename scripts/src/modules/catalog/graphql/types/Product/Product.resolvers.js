import {select} from '../../../../../evershop/postgres-query-builder/index.js';
import buildUrl from '../../../../../evershop/router/buildUrl.js';
import camelCase from '../../../../../evershop/util/camelCase.js';
import getProductsBaseQuery from '../../../services/getProductsBaseQuery.js';
import ProductCollection from '../../../services/ProductCollection.js';
import pool from '../../../../../evershop/db/connection.js';

export default {
  Product: {
    url: async (product, _, env) => {
      // Get the url rewrite for this product
      const urlRewrite = await select(env)
        .from('url_rewrite')
        .where('entity_uuid', '=', product.uuid)
        .and('entity_type', '=', 'product')
        .load(pool);
      if (!urlRewrite) {
        return buildUrl('productView', { uuid: product.uuid });
      } else {
        return urlRewrite.request_path;
      }
    }
  },
  Query: {
    product: async (_, { id }, env) => {
      const query = getProductsBaseQuery(env);
      query.where('product.product_id', '=', id);
      const result = await query.load(pool);
      if (!result) {
        return null;
      } else {
        return camelCase(result);
      }
    },
    products: async (_, { filters = [] }, context) => {
      const query = getProductsBaseQuery(context);
      const root = new ProductCollection(query);
      const user= context.user;
      await root.init({}, { filters }, { user, context });
      return root;
    }
  }
};
