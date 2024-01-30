import { getSetting } from '../../../../../setting/services/setting.js';
import { toPrice } from '../../../../../checkout/services/toPrice.js';
import getConfig from '../../../../../../evershop/util/getConfig.js';
import { getTaxRates } from '../../../../services/getTaxRates.js';
import { getTaxPercent } from '../../../../services/getTaxPercent.js';
import { calculateTaxAmount } from '../../../../services/calculateTaxAmount.js';

export default {
  Product: {
    price: async (product, _, { user }, env) => {
      const price = parseFloat(product.price);
      const taxConfigDisplay = await getConfig(env,
        'pricing',
        false
      );
      console.error('taxConfigDisplay', taxConfigDisplay)
      const taxClassId = product.taxClass;
      if (!taxClassId || !taxConfigDisplay.tax.display_catalog_price_including_tax || user) {
        return {
          regular: price,
          special: price // TODO: implement special price
        };
      } else {
        const taxRates = await getTaxRates(
          env,
          taxClassId,
          await getSetting('storeCountry', null),
          await getSetting('storeProvince', null),
          await getSetting('storePostalCode', null)
        );

        // We display the price including tax based on the store address.
        // TODO: This has to be changed to the customer address.
        const percentage = getTaxPercent(taxRates);
        const taxAmount = calculateTaxAmount(percentage, price, 1);
        const includedTaxPrice = toPrice(price + taxAmount);
        return {
          regular: includedTaxPrice,
          special: includedTaxPrice // TODO: implement special price
        };
      }
    }
  }
};
