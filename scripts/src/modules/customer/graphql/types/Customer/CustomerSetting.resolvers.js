import getConfig from '../../../../../evershop/util/getConfig.js';

export default {
  Setting: {
    customerAddressSchema: () => getConfig(env,'customer.addressSchema', undefined)
  }
};
