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
      const statusList = JSON.parse(await getConfig(env,'oms.order.paymentStatus', {}));
      console.error(Object.keys(statusList));
      return Object.keys(statusList).map((key) => ({
          ...statusList[key],
          code: key
        }));
    }
  }
};
