import getConfig from '@evershop/evershop/src/lib/util/getConfig';

export const getCookieSecret = () => getConfig('system.session.cookieSecret', 'keyboard cat');
