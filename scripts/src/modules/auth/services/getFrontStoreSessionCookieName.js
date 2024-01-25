import getConfig from '@evershop/evershop/src/lib/util/getConfig';

export const getFrontStoreSessionCookieName = () =>
  getConfig('system.session.cookieName', 'sid');
