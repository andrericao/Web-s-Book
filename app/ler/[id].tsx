import { useLocalSearchParams } from 'expo-router';

import { TelaDeLeitura } from '@/modules/leitura/ui/TelaDeLeitura';

export default function Ler() {
  const { id, posicao } = useLocalSearchParams<{ id: string; posicao?: string }>();
  const inicio = Number(posicao);
  return <TelaDeLeitura id={id} posicao={Number.isInteger(inicio) && inicio > 0 ? inicio : undefined} />;
}
