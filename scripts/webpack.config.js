const webpack = require("webpack");

module.exports = (env, options) => {
  return {
    entry: "./src/index.js",
    mode: "production",
    optimization: {
      minimize: true,
    },
    performance: {
      hints: false,
    },
    output: {
      path: __dirname + "/dist",
      publicPath: "dist",
      filename: "index.js",
      libraryTarget: 'module',
    },
    plugins: [
      new webpack.ProvidePlugin({
        process: "process/browser",
      }),
      new webpack.ProvidePlugin({
        Buffer: ["buffer", "Buffer"],
      }),
    ],
    experiments: {
      outputModule: true,
    },
    resolve: {
      fallback: {
        path: require.resolve("path-browserify"),
        crypto: require.resolve("crypto-browserify"),
        stream: require.resolve("stream-browserify"),
        https: require.resolve("https-browserify"),
        os: require.resolve("os-browserify/browser"),
        zlib: require.resolve("browserify-zlib"),
        util: require.resolve("util/"),
        url: require.resolve("url/"),
        http: require.resolve("stream-http"),
        assert: require.resolve("assert/"),
        querystring: require.resolve("querystring-es3"),
        fs: false,
        child_process: false,
        net: false,
        tls: false,
        process: false,
        async_hooks: false,
        process: false,
        dgram: false,
      },
    },
    module: {
      rules: [
        // { test: /\.m?js/, exclude: /node_modules/, type: "javascript/auto" },
        {
          test: /.*\.js$/,
          type: 'javascript/auto',
          exclude: /node_modules/,
          resolve: {
            fullySpecified: false
          },
          use: [
            {
              loader: 'babel-loader',
              options: {
                presets: [
                  [
                    '@babel/preset-env',
                    {
                      targets: {
                        browsers: ['IE 11']
                      },
                      debug: true,
                      modules: false,
                      useBuiltIns: 'usage',
                      bugfixes: true,
                      corejs: 3
                    }
                  ]
                ],
                plugins: [
                  [
                    '@babel/plugin-transform-runtime',
                    {
                      corejs: { version: 3, proposals: true },
                      helpers: true,
                      regenerator: true,
                      useESModules: true
                    }
                  ]
                ]
              }
            }
          ]
        }
      ]
    }
  };
};
