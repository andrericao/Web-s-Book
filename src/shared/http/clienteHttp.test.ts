import { AxiosError, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios';

import { i18n } from '@/shared/i18n/i18n';

import { criarClienteHttp } from './clienteHttp';

function responder(status: number, data: unknown) {
  return async (config: InternalAxiosRequestConfig): Promise<AxiosResponse> => {
    const response = { status, data, config, headers: {}, statusText: '' };
    if (status >= 400) throw new AxiosError('falhou', undefined, config, undefined, response);
    return response;
  };
}

describe('cliente HTTP', () => {
  it('envia o idioma escolhido', async () => {
    await i18n.changeLanguage('es');
    const resposta = await criarClienteHttp('http://api').get('/partes', { adapter: responder(200, []) });
    expect(resposta.config.headers.get('Accept-Language')).toBe('es');
  });

  it('traduz problem+json em erro com code e status', async () => {
    const pedido = criarClienteHttp('http://api').get('/x', {
      adapter: responder(404, { status: 404, code: 'NAO_ENCONTRADO' }),
    });
    await expect(pedido).rejects.toMatchObject({ code: 'NAO_ENCONTRADO', status: 404 });
  });

  it('não inventa code quando a resposta não segue o contrato', async () => {
    const pedido = criarClienteHttp('http://api').get('/x', { adapter: responder(502, '<html>') });
    await expect(pedido).rejects.toMatchObject({ code: 'DESCONHECIDO', status: 502 });
  });

  it('avisa quando não há conexão', async () => {
    const pedido = criarClienteHttp('http://api').get('/x', {
      adapter: async () => Promise.reject(new AxiosError('rede')),
    });
    await expect(pedido).rejects.toMatchObject({ code: 'SEM_CONEXAO' });
  });
});
