import { deveRepetir } from './consultas';
import { ErroDaApi } from './ErroDaApi';

describe('repetição de consultas', () => {
  it('repete sem conexão e em falha do servidor, até o limite', () => {
    expect(deveRepetir(0, new ErroDaApi('SEM_CONEXAO'))).toBe(true);
    expect(deveRepetir(1, new ErroDaApi('DESCONHECIDO', 503))).toBe(true);
    expect(deveRepetir(2, new ErroDaApi('SEM_CONEXAO'))).toBe(false);
  });

  it('não repete o que a API recusou', () => {
    expect(deveRepetir(0, new ErroDaApi('NAO_ENCONTRADO', 404))).toBe(false);
    expect(deveRepetir(0, new Error('outro'))).toBe(false);
  });
});
