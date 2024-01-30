import getConfig from '@evershop/evershop/src/lib/util/getConfig';

export const getFrontStoreSessionCookieName = () =>
  getConfig(env,'system.session.cookieName', 'sid');
