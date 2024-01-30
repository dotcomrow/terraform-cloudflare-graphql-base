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
  return await env.CONFIG.get(path) ? await env.CONFIG.get(path) : defaultValue;
}

// eslint-disable-next-line no-multi-assign
export default getConfig;
