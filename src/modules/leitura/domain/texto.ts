export type Secao = 'historia' | 'ensinamentos' | 'licao';

/** Parágrafo de uma seção. `inicio` é a posição no texto completo da revisão. */
export interface Bloco {
  secao: Secao;
  texto: string;
  inicio: number;
}

export type TextoDaExperiencia = Partial<Record<Secao, string | null>>;

const ORDEM: Secao[] = ['historia', 'ensinamentos', 'licao'];
const SEPARADOR = '\n\n';

/** Divide a experiência em parágrafos, na ordem história, ensinamentos e lição. */
export function dividirEmBlocos(experiencia: TextoDaExperiencia): Bloco[] {
  const blocos: Bloco[] = [];
  let base = 0;
  for (const secao of ORDEM) {
    const conteudo = experiencia[secao];
    if (!conteudo?.trim()) continue;
    for (const achado of conteudo.matchAll(/[^\n]+/g)) {
      const texto = achado[0].trim();
      const recuo = achado[0].length - achado[0].trimStart().length;
      if (texto) blocos.push({ secao, texto, inicio: base + achado.index + recuo });
    }
    base += conteudo.length + SEPARADOR.length;
  }
  return blocos;
}

/** Frases curtas o bastante para o leitor em voz alta não cortar. */
export function dividirEmFrases(texto: string): string[] {
  return (texto.match(/[^.!?…]+(?:[.!?…]+["”’)]*|$)/g) ?? []).map((f) => f.trim()).filter(Boolean);
}
