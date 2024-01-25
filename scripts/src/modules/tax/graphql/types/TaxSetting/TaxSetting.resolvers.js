import getConfig from '@evershop/evershop/src/lib/util/getConfig.js';

export default {
  Setting: {
    displayCatalogPriceIncludeTax: () => getConfig(
        'pricing.tax.display_catalog_price_including_tax',
        false
      ),
    displayCheckoutPriceIncludeTax: () => getConfig(
        'pricing.tax.display_checkout_price_including_tax',
        false
      )
  }
};
