import getConfig from '@evershop/evershop/src/lib/util/getConfig';

export const getAdminSessionCookieName = () =>
  getConfig(env,'system.session.adminCookieName', 'asid');
