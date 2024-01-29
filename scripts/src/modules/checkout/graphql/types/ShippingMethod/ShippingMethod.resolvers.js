import {select} from '../../../../../evershop/postgres-query-builder/index.js';
import camelCase from '../../../../../evershop/util/camelCase.js';
import pool from '../../../../../evershop/db/connection.js';

export default {
  Query: {
    shippingMethods: async (val, _, env) => {
      const shippingMethods = await select(env)
        .limit(0, 1000)
        .from('shipping_method')
        .orderBy('shipping_method_id', 'DESC')
        .execute(pool);
      return shippingMethods.map((row) => camelCase(row));
    }
  }
};
