module.exports = {
  transpileDependencies: ['vue-router'],
  configureWebpack: {
    devtool: 'source-map',
    performance: {
      maxEntrypointSize: 512000,
      maxAssetSize: 512000,
    },
  },
  css: {
    loaderOptions: {
      scss: {
        sassOptions: {
          silenceDeprecations: [
            'legacy-js-api',
            'import',
            'global-builtin',
            'color-functions',
            'if-function',
          ],
        },
      },
    },
  },
  chainWebpack(config) {
    // Avoid "Cannot set property mark" TypeError with fork-ts-checker + TypeScript 5 / Node 20+
    config.plugins.delete('fork-ts-checker');
  },
};
