import type { AxiosInstance } from 'axios';

import type {
  AcervoRepository,
  Capitulo,
  Experiencia,
  ExperienciaResumo,
  Pagina,
  Parte,
} from '../domain/acervo';

/** Acervo pela API, conforme openapi.yaml. */
export function criarAcervoApi(http: AxiosInstance): AcervoRepository {
  return {
    partes: async () => (await http.get<Parte[]>('/partes')).data,
    capitulos: async (tema) => (await http.get<Capitulo[]>(`/partes/${tema}/capitulos`)).data,
    experiencias: async (filtro) =>
      (await http.get<Pagina<ExperienciaResumo>>('/experiencias', { params: filtro })).data,
    experiencia: async (id) => (await http.get<Experiencia>(`/experiencias/${encodeURIComponent(id)}`)).data,
  };
}
