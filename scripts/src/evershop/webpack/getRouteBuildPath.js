import path from 'path';
import { CONSTANTS } from '../helpers';
import { getRouteBuildSubPath } from './getRouteBuildSubPath';

export const getRouteBuildPath = function getRouteBuildPath(route) {
  const subPath = getRouteBuildSubPath(route);
  return path.resolve(CONSTANTS.BUILDPATH, subPath);
};
