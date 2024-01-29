import getConfig from '../../../evershop/util/getConfig.js';

// eslint-disable-next-line no-multi-assign
export default exports = {};

export const toPrice = function toPrice(value, forDisplay = false) {
  let price = parseFloat(value || 0);
  if (Number.isNaN(price)) {
    throw new Error('Price is not a number');
  }
  const rounding = getConfig(env,'pricing.rounding', 'round');
  const precision = getConfig(env,'pricing.precision', 2);
  const precisionFix = parseInt(`1${'0'.repeat(precision)}`, 10);
  switch (rounding) {
    case 'up':
      price = Math.ceil(price * precisionFix) / precisionFix;
      break;
    case 'down':
      price = Math.floor(price * precisionFix) / precisionFix;
      break;
    case 'round':
      price = Math.round(price * precisionFix) / precisionFix;
      break;
    default:
      price = Math.round(price * precisionFix) / precisionFix;
      break;
  }
  if (!forDisplay) {
    return price;
  } else {
    const currency = getConfig(env,'shop.currency', 'USD');
    const language = getConfig(env,'shop.language', 'en');
    return new Intl.NumberFormat(language, {
      style: 'currency',
      currency
    }).format(price);
  }
};
