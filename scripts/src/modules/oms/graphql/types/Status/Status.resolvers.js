import getConfig from '../../../../../evershop/util/getConfig.js';

export default {
  Query: {
    shipmentStatusList: () => {
      const statusList = getConfig('oms.order.shipmentStatus', {});
      return Object.keys(statusList).map((key) => ({
          ...statusList[key],
          code: key
        }));
    },
    paymentStatusList: () => {
      const statusList = getConfig('oms.order.paymentStatus', {});
      return Object.keys(statusList).map((key) => ({
          ...statusList[key],
          code: key
        }));
    }
  }
};
