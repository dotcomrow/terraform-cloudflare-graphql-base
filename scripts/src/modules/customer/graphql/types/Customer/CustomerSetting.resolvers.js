import getConfig from '../../../../../evershop/util/getConfig.js';

export default {
  Setting: {
    customerAddressSchema: async (obj, _, env) => {
      var customer = await getConfig(env,'customer', undefined)
      return customer.addressSchema
    }
  }
};
