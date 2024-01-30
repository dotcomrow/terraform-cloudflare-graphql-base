import normalizePort from './normalizePort';
import { buildUrl } from './buildUrl';
import getConfig from '../util/getConfig';

const port = normalizePort();

// eslint-disable-next-line no-multi-assign
export default exports = {};

/**
 * This function take a route ID, list of params and return the absolute url
 *
 * @param   {string}  routeId
 * @param   {object}  params   Key-Pair value of route params
 *
 * @return  {string} The Url
 */
export const buildAbsoluteUrl = (routeId, params = {}) => {
  const url = buildUrl(routeId, params).replace(/^\/|\/$/g, '');
  const homeUrl = getConfig(env,'shop.homeUrl', `http://localhost:${port}`).replace(
    /^\/|\/$/g,
    ''
  );
  return `${homeUrl}/${url}`;
};
