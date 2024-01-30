import {select} from '../../../../../evershop/postgres-query-builder/index.js';
import pool from '../../../../../evershop/db/connection.js';

export default {
  Query: {
    setting: async (root, _, env) => {
      const setting = await select(env).limit(0,1000).from('setting').execute(pool);
      return setting;
    }
  },
  Setting: {
    storeName: (setting) => {
      const storeName = setting.find((s) => s.name === 'storeName');
      if (storeName) {
        return storeName.value;
      } else {
        return 'EverShop Store';
      }
    }
  }
};
