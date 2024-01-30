import getConfig from '../../../../../evershop/util/getConfig.js';

export default {
  Query: {
    shipmentStatusList: (obj, _, env) => {
      const statusList = getConfig(env,'oms.order.shipmentStatus', {});
      return Object.keys(statusList).map((key) => ({
          ...statusList[key],
          code: key
        }));
    },
    paymentStatusList: (obj, _, env) => {
      const statusList = getConfig(env,'oms.order.paymentStatus', {});
      return Object.keys(statusList).map((key) => ({
          ...statusList[key],
          code: key
        }));
    }
  }
};
