import { alternarMarcador, type Marcador, marcadoresNaPagina } from './marcador';
import { type Medidas, paginaDaPosicao, paginar, porcentagemLida } from './paginacao';
import { dividirEmBlocos, dividirEmFrases } from './texto';

const LINHA = 20;
const LETRAS_POR_LINHA = 40;

function medidas(alturas: number[], outras: Partial<Medidas> = {}): Medidas {
  return {
    alturas,
    alturaDaLinha: LINHA,
    espacoEntreBlocos: 10,
    alturaDaPrimeira: 200,
    alturaDasDemais: 300,
    alturaDoRotulo: 30,
    ...outras,
  };
}

const alturaDe = (texto: string) => Math.ceil(texto.length / LETRAS_POR_LINHA) * LINHA;
const palavras = (n: number) => Array.from({ length: n }, (_, i) => `palavra${i}`).join(' ');

describe('texto', () => {
  it('segue a ordem história, ensinamentos e lição, com a posição no texto completo', () => {
    const experiencia = { licao: 'Fim.', historia: 'Um.\n  Dois.', ensinamentos: 'Três.' };
    const completo = 'Um.\n  Dois.\n\nTrês.\n\nFim.';
    const blocos = dividirEmBlocos(experiencia);
    expect(blocos.map((b) => b.texto)).toEqual(['Um.', 'Dois.', 'Três.', 'Fim.']);
    for (const b of blocos) expect(completo.slice(b.inicio, b.inicio + b.texto.length)).toBe(b.texto);
  });

  it('pula a seção que não veio', () => {
    expect(dividirEmBlocos({ historia: 'Um.', ensinamentos: null }).map((b) => b.secao)).toEqual([
      'historia',
    ]);
  });

  it('divide em frases sem perder o final sem ponto', () => {
    expect(dividirEmFrases('Ele disse: “Vá!” Fui... e agora')).toEqual([
      'Ele disse: “Vá!”',
      'Fui...',
      'e agora',
    ]);
  });
});

describe('paginação', () => {
  it('começa cada seção numa página nova', () => {
    const blocos = dividirEmBlocos({ historia: 'Um.', ensinamentos: 'Dois.', licao: 'Três.' });
    const paginas = paginar(blocos, medidas([LINHA, LINHA, LINHA]));
    expect(paginas.map((p) => p.blocos[0]!.secao)).toEqual(['historia', 'ensinamentos', 'licao']);
  });

  it('divide um parágrafo longo sem perder nem repetir palavras', () => {
    const historia = palavras(300);
    const paginas = paginar(dividirEmBlocos({ historia }), medidas([alturaDe(historia)]));
    expect(paginas.length).toBeGreaterThan(2);
    const partes = paginas.flatMap((p) => p.blocos);
    expect(partes.map((b) => b.texto).join(' ')).toBe(historia);
    for (const b of partes) expect(historia.slice(b.inicio, b.inicio + b.texto.length)).toBe(b.texto);
  });

  it('nenhuma página passa da altura disponível', () => {
    const historia = [palavras(30), palavras(80), palavras(5), palavras(60)].join('\n');
    const blocos = dividirEmBlocos({ historia });
    const paginas = paginar(blocos, medidas(blocos.map((b) => alturaDe(b.texto))));
    paginas.forEach((p, i) => {
      const altura = p.blocos.reduce((soma, b) => soma + alturaDe(b.texto) + 10, -10);
      expect(altura).toBeLessThanOrEqual(i === 0 ? 200 : 300);
    });
  });

  it('não deixa uma linha solta no pé da página', () => {
    const historia = [palavras(20), palavras(20)].join('\n');
    const blocos = dividirEmBlocos({ historia });
    const primeira = alturaDe(blocos[0]!.texto);
    const paginas = paginar(
      blocos,
      medidas(
        blocos.map((b) => alturaDe(b.texto)),
        { alturaDaPrimeira: primeira + 10 + LINHA },
      ),
    );
    expect(paginas[0]!.blocos).toHaveLength(1);
  });

  it('mostra o texto inteiro quando a tela é pequena demais para dividir', () => {
    const historia = palavras(40);
    const paginas = paginar(dividirEmBlocos({ historia }), medidas([200], { alturaDaPrimeira: 10 }));
    expect(paginas).toHaveLength(1);
    expect(paginas[0]!.blocos[0]!.texto).toBe(historia);
  });

  it('acha a página de uma posição', () => {
    const paginas = [0, 100, 250].map((inicio) => ({ inicio, blocos: [] }));
    expect([0, 99, 100, 249, 9999].map((p) => paginaDaPosicao(paginas, p))).toEqual([0, 0, 1, 1, 2]);
    expect(paginaDaPosicao([], 10)).toBe(0);
  });

  it('calcula a porcentagem lida', () => {
    expect([0, 1, 2].map((p) => porcentagemLida(p, 3))).toEqual([33, 67, 100]);
  });
});

describe('marcador', () => {
  const marca: Marcador = { experienciaId: 'e', revisaoId: 'r', posicao: 120, titulo: 'T', tema: 'dinheiro' };

  it('marca e, no segundo toque, retira, mesmo que a página tenha mudado de tamanho', () => {
    const marcadas = alternarMarcador([], marca, { inicio: 120, fim: 200 });
    expect(marcadas).toEqual([marca]);
    expect(alternarMarcador(marcadas, { ...marca, posicao: 80 }, { inicio: 80, fim: 300 })).toEqual([]);
  });

  it('não confunde revisões diferentes', () => {
    expect(marcadoresNaPagina([marca], 'outra', { inicio: 0, fim: 999 })).toEqual([]);
  });
});
