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
      console.error(await getConfig(env,'test', "fail"));
      console.error(await getConfig(env,'test.test', "fail2"));
      console.error(await getConfig(env,'oms.order.paymentStatus', "fail"));
      const statusList = await getConfig(env,'oms.order.paymentStatus', {});
      return Object.keys(statusList).map((key) => ({
          ...statusList[key],
          code: key
        }));
    }
  }
};
