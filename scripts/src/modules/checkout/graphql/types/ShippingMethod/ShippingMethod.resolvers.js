const { select } = require('../../../../../evershop/postgres-query-builder');
const { camelCase } = require('../../../../../evershop/util/camelCase');
const { pool } = require('../../../../../evershop/lib/postgres/connection');

module.exports = {
  Query: {
    shippingMethods: async () => {
      const shippingMethods = await select()
        .from('shipping_method')
        .orderBy('shipping_method_id', 'DESC')
        .execute(pool);
      return shippingMethods.map((row) => camelCase(row));
    }
  }
};
