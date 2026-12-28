import { criarAcervoSimulado } from './acervoSimulado';
import { EXPERIENCIAS_DE_EXEMPLO } from './exemplos';

describe('acervo simulado', () => {
  const acervo = criarAcervoSimulado();

  it('só tem Dinheiro e Carreira disponíveis', async () => {
    const disponiveis = (await acervo.partes()).filter((p) => p.disponivel).map((p) => p.tema);
    expect(disponiveis).toEqual(['dinheiro', 'carreira']);
  });

  it('filtra e pagina como a API', async () => {
    const pagina = await acervo.experiencias({ tema: 'dinheiro', page: 1, size: 1 });
    expect(pagina).toMatchObject({ pagina: 1, tamanho: 1, total: 2 });
    expect(pagina.itens[0]).not.toHaveProperty('historia');
  });

  it('identifica toda história como exemplo', () => {
    expect(EXPERIENCIAS_DE_EXEMPLO.every((e) => e.titulo.startsWith('Exemplo:'))).toBe(true);
  });

  it('responde NAO_ENCONTRADO a um id desconhecido', async () => {
    await expect(acervo.experiencia('x')).rejects.toMatchObject({ code: 'NAO_ENCONTRADO' });
  });
});
