import { criarAcervo } from './composicao';

describe('composição', () => {
  it('sem endereço da API, usa o acervo simulado', async () => {
    expect(await criarAcervo('').partes()).toHaveLength(6);
  });

  it('com endereço, fala com a API', async () => {
    await expect(criarAcervo('http://127.0.0.1:1').partes()).rejects.toMatchObject({ code: 'SEM_CONEXAO' });
  });
});
