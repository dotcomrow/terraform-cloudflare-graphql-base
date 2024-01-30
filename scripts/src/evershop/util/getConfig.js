/**
 * Get the configuration value base on path
 *
 * @param   {string}  path          Path of the configuration
 * @param   {any}  defaultValue     The default value in case the path is not existed
 *
 * @return  {any}                   The configuration value
 */
var obj = {};

async function getConfig(env, path, defaultValue) {
  var kv = env.CONFIG;
  console.error('getConfig', path);
  await kv.get(path).then((value) => {
      console.error('getConfig', path, value);
      if (value === null) {
        obj.value = defaultValue;
      } else {
        obj.value = value;
      }
  });
  try {
    return JSON.parse(obj.value)
  } catch (e) {
    return obj.value
  }
}

// eslint-disable-next-line no-multi-assign
export default getConfig;
