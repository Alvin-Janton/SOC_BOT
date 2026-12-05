/** Guard the installed framework's anchor decoder through its supported build hook. */
module.exports = function safeFragments() {
  return {
    name: 'soc-bot-safe-fragments',
    configureWebpack() {
      return {
        module: {
          rules: [{
            include: require.resolve('@docusaurus/core/lib/client/ClientLifecyclesDispatcher.js'),
            enforce: 'pre',
            use: [require.resolve('./loader.cjs')],
          }],
        },
      };
    },
  };
};
