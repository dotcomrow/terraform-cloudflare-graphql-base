import config from '../config.js';

/**
 * Get the configuration value base on path
 *
 * @param   {string}  path          Path of the configuration
 * @param   {any}  defaultValue     The default value in case the path is not existed
 *
 * @return  {any}                   The configuration value
 */
function getConfig(path, defaultValue) {
  console.log(config);
  return config.has(path) ? config.get(path) : defaultValue;
}

// eslint-disable-next-line no-multi-assign
export default getConfig;
