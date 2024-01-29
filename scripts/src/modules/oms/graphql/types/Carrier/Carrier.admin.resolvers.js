import getConfig from '../../../../../evershop/util/getConfig.js';

export default {
  Query: {
    carriers: () => {
      const carriers = getConfig(env,'oms.carriers', {});
      return Object.keys(carriers).map((key) => ({
          ...carriers[key],
          code: key
        }));
    }
  }
};
