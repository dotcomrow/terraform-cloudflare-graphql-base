import getConfig from '@evershop/evershop/src/lib/util/getConfig';

export const getAdminSessionCookieName = () =>
  getConfig('system.session.adminCookieName', 'asid');
