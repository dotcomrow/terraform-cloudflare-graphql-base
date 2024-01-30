import {select} from '../../../../../evershop/postgres-query-builder/index.js';
import camelCase from '../../../../../evershop/util/camelCase.js';
import getConfig from '../../../../../evershop/util/getConfig.js';
import buildUrl from '../../../../../evershop/router/buildUrl.js';
import pool from '../../../../../evershop/db/connection.js';

export default {
  Query: {
    order: async (_, { uuid }, env) => {
      const query = select(env).from('order');
      query.where('uuid', '=', uuid);
      const order = await query.load(pool);
      if (!order) {
        return null;
      } else {
        return camelCase(order);
      }
    },
    shipmentStatusList: async(obj, _, env) => {
      const list = await getConfig(env,'oms', {})
      return list.order.shipmentStatus
    },
    paymentStatusList: async(obj, _, env) => {
      const list = await getConfig(env,'oms', {})
      return list.order.paymentStatus
    }
  },
  Order: {
    items: async ({ orderId }, _, env) => {
      const items = await select(env)
        .from('order_item')
        .where('order_item_order_id', '=', orderId)
        .execute(pool);
      return items.map((item) => camelCase(item));
    },
    shippingAddress: async ({ shippingAddressId }, _, env) => {
      const address = await select(env)
        .from('order_address')
        .where('order_address_id', '=', shippingAddressId)
        .load(pool);
      return address ? camelCase(address) : null;
    },
    billingAddress: async ({ billingAddressId }, _, env) => {
      const address = await select(env)
        .from('order_address')
        .where('order_address_id', '=', billingAddressId)
        .load(pool);
      return address ? camelCase(address) : null;
    },
    activities: async ({ orderId }, _, env) => {
      const query = select(env).from('order_activity');
      query.where('order_activity_order_id', '=', orderId);
      query.orderBy('order_activity_id', 'DESC');
      const activities = await query.execute(pool);
      return activities
        ? activities.map((activity) => camelCase(activity))
        : null;
    },
    shipment: async ({ orderId, uuid }, _, env) => {
      const shipment = await select(env)
        .from('shipment')
        .where('shipment_order_id', '=', orderId)
        .load(pool);
      return shipment ? { ...camelCase(shipment), orderUuid: uuid } : null;
    },
    shipmentStatus: async({ shipmentStatus }, _, env) => {
      const statusList = await getConfig(env,'oms', {});
      const status = statusList.order.shipmentStatus[shipmentStatus] || {
        name: 'Unknown',
        code: shipmentStatus,
        badge: 'default',
        progress: 'incomplete'
      };

      return {
        ...status.order.shipmentStatus,
        code: shipmentStatus
      };
    },
    paymentStatus: async({ paymentStatus }, _, env) => {
      const statusList = await getConfig(env,'oms', {});
      const status = statusList.order.paymentStatus[paymentStatus] || {
        name: 'Unknown',
        code: paymentStatus,
        badge: 'default',
        progress: 'incomplete'
      };

      return {
        ...status.order.paymentStatus,
        code: paymentStatus
      };
    }
  },
  Customer: {
    orders: async ({ customerId }, _, env) => {
      const orders = await select(env)
        .from('order')
        .where('order.customer_id', '=', customerId)
        .execute(pool);
      return orders.map((row) => camelCase(row));
    }
  },
  OrderItem: {
    productUrl: async ({ productId }, _, env) => {
      const product = await select(env)
        .from('product')
        .where('product_id', '=', productId)
        .load(pool);
      return product ? buildUrl('productEdit', { id: product.uuid }) : null;
    }
  }
};
