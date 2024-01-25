import getConfig from '../../../../../evershop/util/getConfig.js';

export default {
  Setting: {
    customerAddressSchema: () => getConfig('customer.addressSchema', undefined)
  }
};
