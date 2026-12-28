import type { AxiosAdapter } from 'axios';

import { criarClienteHttp } from '@/shared/http/clienteHttp';

import { criarAcervoApi } from './acervoApi';

function preparar(data: unknown) {
  const adapter = jest.fn<ReturnType<AxiosAdapter>, Parameters<AxiosAdapter>>(async (config) => ({
    status: 200,
    statusText: '',
    headers: {},
    config,
    data,
  }));
  const http = criarClienteHttp('http://api/v1');
  http.defaults.adapter = adapter;
  return { acervo: criarAcervoApi(http), pedido: () => adapter.mock.calls[0]![0] };
}

describe('acervo pela API', () => {
  it('pede as partes', async () => {
    const { acervo, pedido } = preparar([{ tema: 'dinheiro', nome: 'Dinheiro', disponivel: true }]);
    expect(await acervo.partes()).toHaveLength(1);
    expect(pedido().url).toBe('/partes');
  });

  it('pede os capítulos do tema', async () => {
    const { acervo, pedido } = preparar([]);
    await acervo.capitulos('saude-emocional');
    expect(pedido().url).toBe('/partes/saude-emocional/capitulos');
  });

  it('filtra as experiências pelos parâmetros do contrato', async () => {
    const { acervo, pedido } = preparar({ itens: [], pagina: 0, tamanho: 3, total: 0 });
    await acervo.experiencias({ tema: 'dinheiro', size: 3 });
    expect(pedido()).toMatchObject({ url: '/experiencias', params: { tema: 'dinheiro', size: 3 } });
  });

  it('não deixa o id mudar o caminho', async () => {
    const { acervo, pedido } = preparar({});
    await acervo.experiencia('../me');
    expect(pedido().url).toBe('/experiencias/..%2Fme');
  });
});
