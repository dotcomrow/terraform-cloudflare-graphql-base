import getConfig from '../../../../../evershop/util/getConfig.js';

export default {
  Setting: {
    displayCatalogPriceIncludeTax: async (obj, _, env) => {
      const config = await getConfig(env,
        'pricing',
        false
      )
      return config.tax.display_catalog_price_including_tax
    },
    displayCheckoutPriceIncludeTax: async (obj, _, env) => {
      const config = await getConfig(env,
        'pricing',
        false
      )
      return config.tax.display_checkout_price_including_tax
    }
  }
};
