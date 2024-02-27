import getConfig from '@evershop/evershop/src/lib/util/getConfig';

export const getCookieSecret = () => getConfig(env,'system.session.cookieSecret', 'keyboard cat');
