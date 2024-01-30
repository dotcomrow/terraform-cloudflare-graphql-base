import getConfig from '../../../../../evershop/util/getConfig.js';

export default {
  Setting: {
    allowedCountries: (setting) => {
      const allowedCountries = setting.find(
        (s) => s.name === 'allowedCountries'
      );
      if (allowedCountries && allowedCountries.value) {
        return JSON.parse(allowedCountries.value);
      } else {
        return ['US'];
      }
    },
    weightUnit: async (obj, _, env) => {
      const shop = await getConfig(env,'shop', 'kg')
      return shop.weightUnit
    }
  }
};
