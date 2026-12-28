import { StatusBar } from 'expo-status-bar';
import { vars } from 'nativewind';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { useAparencia } from './preferenciaDeTema';
import { variaveisDe } from './tokens';

export function RaizDoTema({ children }: { children: ReactNode }) {
  const aparencia = useAparencia();
  return (
    <View className="flex-1 bg-fundo" style={vars(variaveisDe(aparencia))}>
      <StatusBar style={aparencia === 'escuro' ? 'light' : 'dark'} />
      {children}
    </View>
  );
}
