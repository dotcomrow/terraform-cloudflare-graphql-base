import getConfig from '../../../../../evershop/util/getConfig.js';

export default {
  Setting: {
    displayCatalogPriceIncludeTax: () => getConfig(env,
        'pricing.tax.display_catalog_price_including_tax',
        false
      ),
    displayCheckoutPriceIncludeTax: () => getConfig(env,
        'pricing.tax.display_checkout_price_including_tax',
        false
      )
  }
};
