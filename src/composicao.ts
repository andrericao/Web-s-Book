import type { AcervoRepository } from '@/modules/acervo/domain/acervo';
import { criarAcervoApi } from '@/modules/acervo/infrastructure/acervoApi';
import { criarAcervoSimulado } from '@/modules/acervo/infrastructure/acervoSimulado';
import { criarClienteHttp } from '@/shared/http/clienteHttp';

/** Único lugar que escolhe de onde vêm os dados. */
export function criarAcervo(enderecoDaApi = process.env.EXPO_PUBLIC_API_URL): AcervoRepository {
  return enderecoDaApi ? criarAcervoApi(criarClienteHttp(enderecoDaApi)) : criarAcervoSimulado();
}
