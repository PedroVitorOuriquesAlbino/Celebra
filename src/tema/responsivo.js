// Atualiza a largura quando a janela ou orientação muda.
import { useWindowDimensions } from 'react-native';

export function useResponsivo() {
  const { width } = useWindowDimensions();

  return {
    largura: width,
    isMobile: width < 768, // 768px é o limite para celular.
  };
}