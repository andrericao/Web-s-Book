import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export const FONTES = {
  livro: 'Literata_400Regular',
  simples: 'Inter_400Regular',
  legivel: 'AtkinsonHyperlegible_400Regular',
  espacada: 'Lexend_400Regular',
} as const;
export type Fonte = keyof typeof FONTES;

export const TAMANHO_MINIMO = 16;
export const TAMANHO_MAXIMO = 24;
const PASSO = 2;

interface PreferenciasDeLeitura {
  fonte: Fonte;
  tamanho: number;
  folgada: boolean;
  escolherFonte: (fonte: Fonte) => void;
  aumentar: () => void;
  diminuir: () => void;
  alternarEspaco: () => void;
}

export const usePreferenciasDeLeitura = create<PreferenciasDeLeitura>()(
  persist(
    (set) => ({
      fonte: 'livro',
      tamanho: 18,
      folgada: true,
      escolherFonte: (fonte) => set({ fonte }),
      aumentar: () => set((s) => ({ tamanho: Math.min(TAMANHO_MAXIMO, s.tamanho + PASSO) })),
      diminuir: () => set((s) => ({ tamanho: Math.max(TAMANHO_MINIMO, s.tamanho - PASSO) })),
      alternarEspaco: () => set((s) => ({ folgada: !s.folgada })),
    }),
    { name: 'websbook.leitura', storage: createJSONStorage(() => AsyncStorage) },
  ),
);

/** Estilo do texto corrido. A altura da linha é inteira para a paginação não acumular frações. */
export function useEstiloDoTexto() {
  const { fonte, tamanho, folgada } = usePreferenciasDeLeitura();
  return {
    fontFamily: FONTES[fonte],
    fontSize: tamanho,
    lineHeight: Math.round(tamanho * (folgada ? 1.8 : 1.45)),
  };
}
