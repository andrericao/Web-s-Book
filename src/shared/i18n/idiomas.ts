export const IDIOMAS = ['pt-BR', 'en', 'es'] as const;
export type Idioma = (typeof IDIOMAS)[number];

export const IDIOMA_PADRAO: Idioma = 'pt-BR';

/** Escolhe o primeiro idioma do aparelho que o app conhece. */
export function idiomaPreferido(doAparelho: readonly (string | null)[]): Idioma {
  for (const codigo of doAparelho) {
    const achado = IDIOMAS.find((i) => i.slice(0, 2) === codigo?.slice(0, 2).toLowerCase());
    if (achado) return achado;
  }
  return IDIOMA_PADRAO;
}
