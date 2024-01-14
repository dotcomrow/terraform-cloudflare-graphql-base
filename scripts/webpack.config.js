import path from 'path';
import { fileURLToPath } from 'url';
import { path_browserify } from 'path-browserify';
import { crypto } from 'crypto-browserify';
import { babel_polyfill } from '@babel/polyfill';
import { buffer } from 'buffer/';
import { stream_browserify } from 'stream-browserify';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
    entry: "./src/index.js",
    mode: "production",
    optimization: {
      minimize: true
    },
    performance: {
      hints: false
    },
    output: {
      path: __dirname + "/dist",
      publicPath: "dist",
      filename: "index.mjs",
      library: {
        type: 'module',
      },
    },
    experiments: {
      outputModule: true,
    },
    resolve: {
      fallback: {
        path: path_browserify,
        crypto: crypto,
        "babel-polyfill": babel_polyfill,
        buffer: buffer,
        stream: stream_browserify,
      }
    }
  };