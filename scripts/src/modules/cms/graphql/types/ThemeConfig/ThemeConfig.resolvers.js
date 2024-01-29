import getConfig from '../../../../../evershop/util/getConfig.js';

export default {
  Query: {
    themeConfig: () => getConfig(env,'themeConfig')
  }
};
