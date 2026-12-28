import { Redirect, useLocalSearchParams } from 'expo-router';

import { TelaDoSumario } from '@/modules/acervo/ui/TelaDoSumario';
import { ehTema } from '@/shared/tema/temas';

export default function Sumario() {
  const { tema } = useLocalSearchParams<{ tema: string }>();
  return ehTema(tema) ? <TelaDoSumario tema={tema} /> : <Redirect href="/livro" />;
}
