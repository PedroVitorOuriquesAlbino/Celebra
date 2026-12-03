import { StyleSheet } from 'react-native';

export const estilosExemploCartoes = StyleSheet.create({
  // Área da lista
  container: {
    padding: 16,
  },

  // Grade de cartões
  grade: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  // Uma coluna no celular
  itemColunaMobile: {
    width: '100%',
  },

  // Duas colunas em telas maiores
  itemColunaWeb: {
    width: '48%',
  },
});

export default estilosExemploCartoes;
