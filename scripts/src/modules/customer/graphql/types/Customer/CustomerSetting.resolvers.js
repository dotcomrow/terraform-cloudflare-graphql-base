import getConfig from '../../../../../evershop/util/getConfig.js';

export default {
  Setting: {
    customerAddressSchema: async (obj, _, env) => await getConfig(env,'customer.addressSchema', undefined)
  }
};
