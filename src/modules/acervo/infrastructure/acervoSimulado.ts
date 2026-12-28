import { ErroDaApi } from '@/shared/http/ErroDaApi';
import { i18n } from '@/shared/i18n/i18n';
import { TEMAS } from '@/shared/tema/temas';

import type { AcervoRepository, Experiencia, ExperienciaResumo } from '../domain/acervo';
import { CAPITULOS_DE_EXEMPLO, EXPERIENCIAS_DE_EXEMPLO } from './exemplos';

const TAMANHO_PADRAO = 20;

function resumir({
  id,
  tema,
  capituloId,
  titulo,
  licao,
  autor,
  selos,
  publicadaEm,
}: Experiencia): ExperienciaResumo {
  return { id, tema, capituloId, titulo, licao, autor, selos, publicadaEm };
}

/** Responde como a API, sem rede. Usado quando EXPO_PUBLIC_API_URL não está definida. */
export function criarAcervoSimulado(experiencias = EXPERIENCIAS_DE_EXEMPLO): AcervoRepository {
  const capitulos = CAPITULOS_DE_EXEMPLO.map((c) => ({
    ...c,
    totalExperiencias: experiencias.filter((e) => e.capituloId === c.id).length,
  }));
  return {
    partes: async () =>
      TEMAS.map((tema) => ({
        tema,
        nome: i18n.t(`temas.${tema}`),
        disponivel: capitulos.some((c) => c.tema === tema),
      })),
    capitulos: async (tema) => capitulos.filter((c) => c.tema === tema),
    experiencias: async ({ tema, capituloId, page = 0, size = TAMANHO_PADRAO }) => {
      const achadas = experiencias.filter(
        (e) => (!tema || e.tema === tema) && (!capituloId || e.capituloId === capituloId),
      );
      const itens = achadas.slice(page * size, (page + 1) * size).map(resumir);
      return { itens, pagina: page, tamanho: size, total: achadas.length };
    },
    experiencia: async (id) => {
      const achada = experiencias.find((e) => e.id === id);
      if (!achada) throw new ErroDaApi('NAO_ENCONTRADO', 404);
      return achada;
    },
  };
}
