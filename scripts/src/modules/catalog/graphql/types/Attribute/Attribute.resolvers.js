/* eslint-disable no-param-reassign */
import {select} from '../../../../../evershop/postgres-query-builder/index.js';
import pool from '../../../../../evershop/db/connection.js';
import camelCase from '../../../../../evershop/util/camelCase.js';

export default {
  Query: {
    attribute: async (_, { id },env) => {
      const attribute = await select(env)
        .limit(0, 1000)
        .from('attribute')
        .where('attribute_id', '=', id)
        .load(pool);
      if (!attribute) {
        return null;
      } else {
        return camelCase(attribute);
      }
    }
  },
  Attribute: {
    options: async (attribute, _, env) => {
      const results = await select(env)
        .limit(0, 1000)
        .from('attribute_option')
        .where('attribute_id', '=', attribute.attributeId)
        .execute(pool);
      return results.map((result) => camelCase(result));
    }
  }
};
