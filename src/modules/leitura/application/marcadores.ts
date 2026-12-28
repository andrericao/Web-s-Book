import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { alternarMarcador, type Intervalo, type Marcador } from '../domain/marcador';

interface Marcadores {
  marcadores: Marcador[];
  alternar: (marcador: Marcador, pagina: Intervalo) => void;
}

/** Guardados só no aparelho: `/leitura/salvos` exige conta, que vem depois. */
export const useMarcadores = create<Marcadores>()(
  persist(
    (set) => ({
      marcadores: [],
      alternar: (marcador, pagina) =>
        set((s) => ({ marcadores: alternarMarcador(s.marcadores, marcador, pagina) })),
    }),
    { name: 'websbook.marcadores', storage: createJSONStorage(() => AsyncStorage) },
  ),
);
