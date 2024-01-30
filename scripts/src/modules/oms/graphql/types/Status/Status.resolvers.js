import getConfig from '../../../../../evershop/util/getConfig.js';

export default {
  Query: {
    shipmentStatusList: async (obj, _, env) => {
      const statusList = await getConfig(env,'oms.order.shipmentStatus', {});
      return Object.keys(statusList).map((key) => ({
          ...statusList[key],
          code: key
        }));
    },
    paymentStatusList: async (obj, _, env) => {
      console.error(env)
      console.error(await getConfig(env,'test', 'broke'))
      const statusList = await getConfig(env,'oms.order.paymentStatus', {});
      return Object.keys(statusList).map((key) => ({
          ...statusList[key],
          code: key
        }));
    }
  }
};
