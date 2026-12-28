import AsyncStorage from '@react-native-async-storage/async-storage';
import { useColorScheme } from 'react-native';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { type Aparencia, type Cores, coresDe } from './tokens';

interface PreferenciaDeTema {
  /** Nulo enquanto a pessoa não escolhe: vale o tema do aparelho. */
  escolhida: Aparencia | null;
  escolher: (aparencia: Aparencia) => void;
}

export const usePreferenciaDeTema = create<PreferenciaDeTema>()(
  persist((set) => ({ escolhida: null, escolher: (escolhida) => set({ escolhida }) }), {
    name: 'websbook.tema',
    storage: createJSONStorage(() => AsyncStorage),
  }),
);

export function useAparencia(): Aparencia {
  const escolhida = usePreferenciaDeTema((s) => s.escolhida);
  const doAparelho = useColorScheme();
  return escolhida ?? (doAparelho === 'dark' ? 'escuro' : 'claro');
}

export function useCores(): Cores {
  return coresDe(useAparencia());
}
