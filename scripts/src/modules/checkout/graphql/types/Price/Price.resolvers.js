import getConfig from '../../../../../evershop/util/getConfig.js';

export default {
  Price: {
    value: (rawPrice) => parseFloat(rawPrice), // TODO: Format for decimal value?
    currency: async (_, { currency }, env) => {
      const curr = currency || await getConfig(env,'shop.currency', 'USD');
      return curr;
    },
    text: async (rawPrice, { currency }, env) => {
      const price = parseFloat(rawPrice); // TODO: Format for decimal value?
      const curr = currency || await getConfig(env,'shop.currency', 'USD');
      const language = await getConfig(env,'shop.language', 'en');
      return new Intl.NumberFormat(language, {
        style: 'currency',
        currency: curr
      }).format(price);
    }
  }
};
