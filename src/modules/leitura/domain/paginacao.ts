import type { Bloco } from './texto';

export interface PaginaDeLeitura {
  blocos: Bloco[];
  inicio: number;
}

export interface Medidas {
  /** Altura de cada bloco, na ordem, sem o espaço entre parágrafos. */
  alturas: number[];
  alturaDaLinha: number;
  espacoEntreBlocos: number;
  /** Espaço para o texto na primeira página, já sem o título. */
  alturaDaPrimeira: number;
  alturaDasDemais: number;
  /** Nome da seção, no alto da página em que ela começa. */
  alturaDoRotulo: number;
}

/** O corte é uma estimativa pela média de letras por linha; a folga evita passar do fim da página. */
const FOLGA_DO_CORTE = 0.92;
const MINIMO_DE_LINHAS = 2;

function ondeCortar(texto: string, maximo: number): number {
  return Math.max(0, texto.lastIndexOf(' ', Math.floor(maximo)));
}

/**
 * Distribui os blocos em páginas. Cada seção começa numa página nova, e um parágrafo que não cabe
 * continua na página seguinte.
 */
export function paginar(blocos: Bloco[], medidas: Medidas): PaginaDeLeitura[] {
  const { alturaDaLinha, espacoEntreBlocos, alturaDoRotulo } = medidas;
  const paginas: PaginaDeLeitura[] = [];
  let atual: Bloco[] = [];
  let resto = medidas.alturaDaPrimeira;

  const fechar = () => {
    if (!atual.length) return;
    paginas.push({ blocos: atual, inicio: atual[0]!.inicio });
    atual = [];
    resto = medidas.alturaDasDemais;
  };

  blocos.forEach((bloco, i) => {
    const mudouDeSecao = i > 0 && blocos[i - 1]!.secao !== bloco.secao;
    if (mudouDeSecao) {
      fechar();
      resto -= alturaDoRotulo;
    }
    const linhas = Math.max(1, Math.round((medidas.alturas[i] ?? 0) / alturaDaLinha));
    const letrasPorLinha = bloco.texto.length / linhas;
    let falta = bloco;
    while (falta.texto) {
      const cabem = Math.floor(resto / alturaDaLinha);
      const precisa = Math.ceil(falta.texto.length / letrasPorLinha - 1e-6);
      if (precisa <= cabem) {
        atual.push(falta);
        resto -= precisa * alturaDaLinha + espacoEntreBlocos;
        return;
      }
      const corte =
        cabem >= MINIMO_DE_LINHAS ? ondeCortar(falta.texto, cabem * letrasPorLinha * FOLGA_DO_CORTE) : 0;
      if (corte > 0) {
        atual.push({ ...falta, texto: falta.texto.slice(0, corte) });
        falta = { ...falta, texto: falta.texto.slice(corte + 1), inicio: falta.inicio + corte + 1 };
      } else if (!atual.length) {
        // Tela pequena demais para dividir: a página rola.
        atual.push(falta);
        falta = { ...falta, texto: '' };
      }
      fechar();
    }
  });
  fechar();
  return paginas;
}

/** Página em que está uma posição do texto. Sobrevive à troca de fonte e de tela. */
export function paginaDaPosicao(paginas: PaginaDeLeitura[], posicao: number): number {
  const depois = paginas.findIndex((p) => p.inicio > posicao);
  return Math.max(0, (depois === -1 ? paginas.length : depois) - 1);
}

export function porcentagemLida(pagina: number, total: number): number {
  return Math.round(((pagina + 1) / total) * 100);
}
