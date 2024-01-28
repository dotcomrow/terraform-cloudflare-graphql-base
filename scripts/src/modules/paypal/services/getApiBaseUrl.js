import { getSetting } from '../../setting/services/setting.js';

export const getApiBaseUrl = async function getApiBaseUrl() {
  const url = await getSetting(
    'paypalEnvironment',
    'https://api-m.sandbox.paypal.com'
  );
  return url;
};
