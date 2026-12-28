module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      // O zustand usa import.meta, que o navegador recusa fora de um módulo: sem isto a web abre em branco.
      ['babel-preset-expo', { jsxImportSource: 'nativewind', unstable_transformImportMeta: true }],
      'nativewind/babel',
    ],
  };
};
