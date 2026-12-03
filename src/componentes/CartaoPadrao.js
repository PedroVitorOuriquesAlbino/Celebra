// Cartão reutilizável com conteúdo opcional.
import { StyleSheet } from 'react-native';
import { Card, Button } from 'react-native-paper';

export default function CartaoPadrao({
  title = 'Sem título',   // Título padrão.
  children,               // Conteúdo do cartão.
  buttonLabel,            // Texto do botão.
  onPress,
  ...props                // Demais opções do cartão.
}) {
  return (
    <Card style={styles.card} {...props}>
      <Card.Title title={title} />

      <Card.Content>{children}</Card.Content>

      {/* Só mostra o botão quando há um texto. */}
      {!!buttonLabel && (
        <Card.Actions>
          <Button mode="contained" onPress={onPress}>
            {buttonLabel}
          </Button>
        </Card.Actions>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 14,
  },
});