import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';

import type { Tema } from '@/shared/tema/temas';

import type { FiltroDeExperiencias } from '../domain/acervo';
import { useAcervo } from './AcervoContext';

/** O idioma entra na chave porque a API responde conforme o Accept-Language. */
function useChave(...partes: unknown[]) {
  const { i18n } = useTranslation();
  return ['acervo', i18n.language, ...partes];
}

export function usePartes() {
  const acervo = useAcervo();
  return useQuery({ queryKey: useChave('partes'), queryFn: () => acervo.partes() });
}

export function useCapitulos(tema: Tema) {
  const acervo = useAcervo();
  return useQuery({ queryKey: useChave('capitulos', tema), queryFn: () => acervo.capitulos(tema) });
}

export function useExperiencias(filtro: FiltroDeExperiencias, ativa = true) {
  const acervo = useAcervo();
  return useQuery({
    queryKey: useChave('experiencias', filtro),
    queryFn: () => acervo.experiencias(filtro),
    enabled: ativa,
  });
}

export function useExperiencia(id: string) {
  const acervo = useAcervo();
  return useQuery({ queryKey: useChave('experiencia', id), queryFn: () => acervo.experiencia(id) });
}
