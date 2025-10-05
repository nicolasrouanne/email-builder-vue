const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: true,
  chainWebpack: config => {
    config.resolve.alias.set('vue', '@vue/compat')
  },
  configureWebpack: {
    resolve: {
      alias: {
        vue: '@vue/compat'
      }
    }
  }
})
