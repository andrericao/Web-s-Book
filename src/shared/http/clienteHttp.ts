import { type AxiosInstance, create } from 'axios';

import { idiomaAtual } from '@/shared/i18n/i18n';

import { ErroDaApi } from './ErroDaApi';

const TEMPO_LIMITE_MS = 15_000;

export function criarClienteHttp(baseURL: string): AxiosInstance {
  const cliente = create({ baseURL, timeout: TEMPO_LIMITE_MS });
  cliente.interceptors.request.use((pedido) => {
    pedido.headers.set('Accept-Language', idiomaAtual());
    return pedido;
  });
  cliente.interceptors.response.use(undefined, (erro: unknown) => Promise.reject(ErroDaApi.de(erro)));
  return cliente;
}
