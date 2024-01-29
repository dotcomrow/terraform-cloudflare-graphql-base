import {select} from '../../../../../evershop/postgres-query-builder/index.js';
import buildUrl from '../../../../../evershop/router/buildUrl.js';
import camelCase from '../../../../../evershop/util/camelCase.js';
import { getCartByUUID } from '../../../services/getCartByUUID.js';

export default {
  Query: {
    cart: async (_, { id }, context) => {
      try {
        const cart = await getCartByUUID(context, id || context.cartId);
        return camelCase(cart.exportData());
      } catch (error) {
        return null;
      }
    }
  },
  Cart: {
    items: async (cart) => {
      const items = cart.items || [];
      return items.map((item) => ({
        ...camelCase(item),
        removeApi: buildUrl('removeMineCartItem', { item_id: item.uuid })
      }));
    },
    shippingAddress: async ({ shippingAddressId }, _,env) => {
      const address = await select(env)
        .from('cart_address')
        .where('cart_address_id', '=', shippingAddressId)
        .load(pool);
      return address ? camelCase(address) : null;
    },
    billingAddress: async ({ billingAddressId }, _, env) => {
      const address = await select(env)
        .from('cart_address')
        .where('cart_address_id', '=', billingAddressId)
        .load(pool);
      return address ? camelCase(address) : null;
    },
    addItemApi: (cart) => buildUrl('addCartItem', { cart_id: cart.uuid }),
    addPaymentMethodApi: (cart) =>
      buildUrl('addCartPaymentMethod', { cart_id: cart.uuid }),
    addShippingMethodApi: (cart) =>
      buildUrl('addCartShippingMethod', { cart_id: cart.uuid }),
    addContactInfoApi: (cart) =>
      buildUrl('addCartContactInfo', { cart_id: cart.uuid }),
    addAddressApi: (cart) => buildUrl('addCartAddress', { cart_id: cart.uuid })
  }
};
