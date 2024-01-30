import config from '../config.js';

/**
 * Get the configuration value base on path
 *
 * @param   {string}  path          Path of the configuration
 * @param   {any}  defaultValue     The default value in case the path is not existed
 *
 * @return  {any}                   The configuration value
 */

let configObj = null;

async function getConfig(env, path, defaultValue) {
  if (!configObj) {
    configObj = new config(env);
    console.error('env', env);
    console.error('CONFIG', env.CONFIG);
    console.error('configObj', await JSON.stringify(env.CONFIG.get('oms.order.paymentStatus')));
  }
  return  (await configObj.has(path) ? await configObj.get(path) : defaultValue);
}

// eslint-disable-next-line no-multi-assign
export default getConfig;
