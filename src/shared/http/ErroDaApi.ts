import { isAxiosError } from 'axios';

/** Erro no formato problem+json. As telas decidem por `code`, nunca pelo texto. */
export class ErroDaApi extends Error {
  constructor(
    readonly code: string,
    readonly status?: number,
  ) {
    super(code);
    this.name = 'ErroDaApi';
  }

  static de(erro: unknown): ErroDaApi {
    if (!isAxiosError(erro) || !erro.response) return new ErroDaApi('SEM_CONEXAO');
    const corpo: unknown = erro.response.data;
    const code =
      typeof corpo === 'object' && corpo !== null && 'code' in corpo ? String(corpo.code) : 'DESCONHECIDO';
    return new ErroDaApi(code, erro.response.status);
  }
}
