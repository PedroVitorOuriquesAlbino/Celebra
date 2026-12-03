// Exemplo de cartões responsivos

import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import CartaoPadrao from '../../componentes/CartaoPadrao';
import { useResponsivo } from '../../tema/responsivo';
import { estilosExemploCartoes as styles } from '../../estilos/estilosExemploCartoes';

/**
 * Eventos de exemplo para testar o cartão.
 */
const eventos = [
  { id: '1', titulo: 'Casamento Ana', descricao: 'Sábado, 14h', botao: 'Ver detalhes' },
  { id: '2', titulo: 'Formatura Lucas', descricao: 'Domingo, 19h', botao: 'Ver detalhes' },
  { id: '3', titulo: 'Aniversário 15 anos', descricao: 'Sexta, 21h', botao: 'Ver detalhes' },
  { id: '4', titulo: 'Evento corporativo', descricao: 'Segunda, 9h', botao: null }, // Sem botão.
];

export default function TelaExemploCartoes() {
  // Ajusta a grade ao tamanho da tela.
  const { isMobile } = useResponsivo();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Cartões */}
      <View style={styles.grade}>
        {eventos.map((evento) => (
          /* Cada cartão ocupa uma coluna no celular e duas na Web. */
          <View
            key={evento.id}
            style={isMobile ? styles.itemColunaMobile : styles.itemColunaWeb}
          >
            <CartaoPadrao
              title={evento.titulo}
              buttonLabel={evento.botao}
              onPress={() => console.log('Clicou em', evento.titulo)}
            >
              <Text>{evento.descricao}</Text>
            </CartaoPadrao>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
