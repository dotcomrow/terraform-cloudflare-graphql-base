import { existsSync } from 'fs';
import path from 'path';

export default exports = {};

export const loadBootstrapScript = async function loadBootstrapScript(module) {
  if (existsSync(path.resolve(module.path, 'bootstrap.js'))) {
    /** We expect the bootstrap script to provide a function as a default export */
    await require(path.resolve(module.path, 'bootstrap.js'))();
  }
};
