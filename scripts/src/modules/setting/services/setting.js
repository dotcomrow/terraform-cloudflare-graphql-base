import {select} from '../../../evershop/postgres-query-builder/index.js';
import pool from '../../../evershop/db/connection.js';
import { get } from 'lodash';

let setting;

const getSetting = async (env, name, defaultValue) => {
  if (!setting) {
    setting = await select(env).limit(0, 1000).from('setting').execute(pool);
  }
  const row = setting.find((s) => s.name === name);
  if (row) {
    return row.value;
  } else {
    return defaultValue;
  }
};

const refreshSetting = async (env) => {
  setting = await select(env).limit(0, 1000).from('setting').execute(pool);
};

export {getSetting};
export {refreshSetting};
