/** As cores vêm de variáveis definidas em src/shared/tema/tokens.ts. */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        fundo: 'var(--fundo)',
        pagina: 'var(--pagina)',
        tinta: 'var(--tinta)',
        apagado: 'var(--apagado)',
        linha: 'var(--linha)',
        destaque: 'var(--destaque)',
        sobre: 'var(--sobre)',
        suave: 'var(--suave)',
      },
      fontFamily: {
        livro: ['Literata_400Regular'],
        'livro-forte': ['Literata_600SemiBold'],
        'livro-italico': ['Literata_400Regular_Italic'],
        texto: ['Inter_400Regular'],
        'texto-forte': ['Inter_600SemiBold'],
      },
    },
  },
};
