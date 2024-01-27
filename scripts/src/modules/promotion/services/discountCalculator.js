import pool from '@evershop/evershop/src/lib/postgres/connection';
import { getValueSync } from '@evershop/evershop/src/lib/util/registry';
import {select} from '@evershop/postgres-query-builder';

export const calculateDiscount = async function calculateDiscount(
  cart,
  couponCode = null
) {
  const calculatorFunctions = getValueSync('discountCalculatorFunctions', []);
  const coupon = await select()
    .from('coupon')
    .where('coupon', '=', couponCode)
    .load(pool);

  // Calling calculator functions
  for (let i = 0; i < calculatorFunctions.length; i += 1) {
    await calculatorFunctions[i](cart, coupon);
  }
};
