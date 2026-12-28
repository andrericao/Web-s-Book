import { createContext, useContext } from 'react';

import type { AcervoRepository } from '../domain/acervo';

const AcervoContext = createContext<AcervoRepository | null>(null);

export const AcervoProvider = AcervoContext.Provider;

export function useAcervo(): AcervoRepository {
  const acervo = useContext(AcervoContext);
  if (!acervo) throw new Error('Falta o AcervoProvider na raiz do aplicativo.');
  return acervo;
}
