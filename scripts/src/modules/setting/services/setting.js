import select from '../../../evershop/postgres-query-builder/index.js';
import pool from '../../../evershop/lib/postgres/connection.js';

let setting;

export const getSetting = async (name, defaultValue) => {
  if (!setting) {
    setting = await select().from('setting').execute(pool);
  }
  const row = setting.find((s) => s.name === name);
  if (row) {
    return row.value;
  } else {
    return defaultValue;
  }
};

export const refreshSetting = async () => {
  setting = await select().from('setting').execute(pool);
};
