import {select} from '../../../../../evershop/postgres-query-builder/index.js';
import camelCase from '../../../../../evershop/util/camelCase.js';
import pool from '../../../../../evershop/db/connection.js';

export default {
  Customer: {
    group: async ({ groupId }, _, env) => {
      const group = await select(env)
        .from('customer_group')
        .where('customer_group.customer_group_id', '=', groupId)
        .load(pool);
      return group ? camelCase(group) : null;
    }
  }
};
