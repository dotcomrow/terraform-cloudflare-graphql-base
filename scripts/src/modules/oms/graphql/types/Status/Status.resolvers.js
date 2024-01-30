import getConfig from '../../../../../evershop/util/getConfig.js';

export default {
  Query: {
    shipmentStatusList: async (obj, _, env) => {
      const statusList = await getConfig(env,'oms', {});
      return Object.keys(statusList.order.shipmentStatus).map((key) => ({
          ...statusList.order.shipmentStatus[key],
          code: key
        }));
    },
    paymentStatusList: async (obj, _, env) => {
      const statusList = await getConfig(env,'oms', {});
      return Object.keys(statusList.order.paymentStatus).map((key) => ({
          ...statusList.order.paymentStatus[key],
          code: key
        }));
    }
  }
};
