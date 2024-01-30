import path from 'path';
import WebpackBar from 'webpackbar';
import { CONSTANTS } from '../../helpers';
import { createBaseConfig } from '../createBaseConfig';
import { getRouteBuildSubPath } from '../getRouteBuildSubPath';
import { isBuildRequired } from '../isBuildRequired';

export const createConfigServer = function createConfigServer(routes) {
  const entry = {};
  routes.forEach((route) => {
    if (!isBuildRequired(route)) {
      return;
    }
    const subPath = getRouteBuildSubPath(route);
    entry[subPath] = [
      path.resolve(CONSTANTS.BUILDPATH, subPath, 'server', 'entry.jsx'),
      path.resolve(
        CONSTANTS.LIBPATH,
        '../components/common/',
        'react',
        'server',
        'render.jsx'
      )
    ];
  });
  const config = createBaseConfig(true);
  const { plugins } = config;
  plugins.push(new WebpackBar({ name: 'Server', color: 'orange' }));

  const loaders = config.module.rules;
  loaders.push({
    test: /\.(css|scss)$/i,
    use: [
      {
        loader: path.resolve(
          CONSTANTS.LIBPATH,
          'webpack/loaders/StyleLoader.js'
        )
      }
    ]
  });
  config.entry = entry;
  config.name = 'Server';

  return config;
};
