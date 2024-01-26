import {select} from '@evershop/postgres-query-builder';
import pool from '@evershop/evershop/src/lib/postgres/connection';
import { getValueSync } from '@evershop/evershop/src/lib/util/registry';

/**
 * This method validate a coupon.
 * @param {Cart} cart
 * @param {String} couponCode
 * @returns {Boolean}
 */
async function validateCoupon(cart, couponCode) {
  const validatorFunctions = getValueSync('couponValidatorFunctions', []);
  let flag = true;
  const coupon = await select()
    .from('coupon')
    .where('coupon', '=', couponCode)
    .load(pool);
  if (!coupon) {
    return false;
  }
  // Loop an object
  await Promise.all(
    validatorFunctions.map(async (func) => {
      try {
        const check = await func(cart, coupon);
        if (!check) {
          flag = false;
        }
      } catch (e) {
        flag = false;
      }
    })
  );

  return flag;
}

export default {
  validateCoupon
};
