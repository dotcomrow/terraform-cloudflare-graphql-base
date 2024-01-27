import getCart from './cart/Cart.js';

export default exports;

/**
 * This function returns a Cart object by ID.
 * @param {*} id
 * @returns {Promise<Cart>}
 */
export const getCartByUUID = async (uuid) => {
  const cart = await getCart(uuid);
  return cart;
};
