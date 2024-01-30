import getConfig from '../../../../../evershop/util/getConfig.js';

export default {
  Query: {
    themeConfig:async (obj, _, env) => await getConfig(env,'themeConfig')
  }
};
