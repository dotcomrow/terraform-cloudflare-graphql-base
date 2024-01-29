import {select} from '../../../../../../evershop/postgres-query-builder/index.js';
import camelCase from '../../../../../../evershop/util/camelCase.js';
import pool from '../../../../../../evershop/db/connection.js';

export default {
  Product: {
    attributeIndex: async (product, _, context) => {
      const query = select(context).from('product_attribute_value_index');
      query.limit(0, 1000);
      query
        .leftJoin('attribute')
        .on(
          'attribute.attribute_id',
          '=',
          'product_attribute_value_index.attribute_id'
        );
      query.where(
        'product_attribute_value_index.product_id',
        '=',
        product.productId
      );
      if (!context.user) {
        query.andWhere('attribute.display_on_frontend', '=', true);
      }
      const attributes = await query.execute(pool);
      return attributes.map((a) => camelCase(a));
    },
    attributes: async (product, _, context) => {
      const valueIndex = (
        await select(context)
          .from('product_attribute_value_index')
          .limit(0, 1000)
          .where('product_id', '=', product.productId)
          .execute(pool)
      ).map((row) => row.attribute_id);
      const attributes = await select(context)
        .from('attribute')
        .limit(0, 1000)
        .where('attribute_id', 'IN', valueIndex)
        .and('display_on_frontend', 'IN', context.user ? [true] : [false, true])
        .execute(pool);
      return attributes.map((a) => camelCase(a));
    }
  }
};
