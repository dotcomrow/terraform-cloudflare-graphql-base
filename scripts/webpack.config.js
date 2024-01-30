const webpack = require("webpack");
// var fs = require('fs');

// const getDirectories = source =>
//   fs.readdirSync(source, { withFileTypes: true })
//     .filter(dirent => dirent.isDirectory())
//     .map(dirent => dirent.name)

// const packageIncludedInBuild = [  
  
// ]

// const packages = getDirectories('./node_modules')

// const packageIncludeList = packages.map((package) => {
//   if (packageIncludedInBuild.includes(package)) {
//     return ("/node_modules/" + package).replace(/-/g, "\\-").replace(/\//g, "\\/")
//   } 
// })

// packageIncludeList.push("\\\/src")
// const packageIncludeString = packageIncludeList.join("|")

// const packageExcludeList = packages.map((package) => {
//   if (!packageIncludedInBuild.includes(package)) {
//     return ("/node_modules/" + package).replace(/-/g, "\\-").replace(/\//g, "\\/")
//   }
// });

// const packageExcludeString = packageExcludeList.join("|")

module.exports = (env, options) => {
  return {
    entry: ['babel-polyfill', "./src/index.js"],
    mode: "production",
    optimization: {
      minimize: false,
    },
    performance: {
      hints: false,
    },
    output: {
      path: __dirname + "/dist",
      publicPath: "dist",
      filename: "index.js",
      libraryTarget: "module",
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
        async_hooks: false,
        dgram: false,
        process:false
      }, 
    },
    module: {
      rules: [
        {
          test: /.*\.js$/,
          type: 'javascript/auto',
          // include: () => {
          //   return new RegExp('(' + packageIncludeString + ')')
          // },
          exclude: {
            and: [/node_modules/],
            not: [
              /luxon/,
              // /uniqid/
            ]
          },
          resolve: {
            fullySpecified: false,
          },
          use: [
            {
              loader: "babel-loader",
              options: {
                presets: [
                  [
                    "@babel/preset-env",
                    {
                      targets: {
                        browsers: ["IE 9"],
                      },
                      debug: false,
                      modules: false,
                      useBuiltIns: "usage",
                      bugfixes: true,
                      corejs: 3
                    }
                  ]
                ],
                plugins: [
                  [
                    "@babel/plugin-transform-runtime",
                    {
                      corejs: { version: 3, proposals: true },
                      helpers: true,
                      regenerator: true,
                      useESModules: true,
                    },
                  ],
                ],
              },
            },
          ],
        },
      ],
    },
  };
};
