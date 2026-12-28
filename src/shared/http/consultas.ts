import { QueryClient } from '@tanstack/react-query';

import { ErroDaApi } from './ErroDaApi';

const TENTATIVAS = 2;
const VALIDADE_MS = 60_000;

/** Só vale repetir o que pode se resolver sozinho: falta de conexão e falha do servidor. */
export function deveRepetir(falhas: number, erro: unknown): boolean {
  if (!(erro instanceof ErroDaApi) || falhas >= TENTATIVAS) return false;
  return erro.status === undefined ? erro.code === 'SEM_CONEXAO' : erro.status >= 500;
}

export function criarConsultas(): QueryClient {
  return new QueryClient({ defaultOptions: { queries: { retry: deveRepetir, staleTime: VALIDADE_MS } } });
}
