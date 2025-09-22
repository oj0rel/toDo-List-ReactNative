import { EntradaDeTexto } from '@/components/EntradaDeTexto';
import { Titulo } from '@/components/Titulo';
import { StyleSheet, View } from 'react-native';

export default function Index() {
  return (
    <View style={styles.container}>
        
        <View style={styles.todoList}>
            <Titulo />

            <View style={styles.formulario}>
                <EntradaDeTexto />
            </View>
        </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    minHeight: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  todoList: {
    backgroundColor: '#0B2027',
    fontFamily: 'Space Mono-Regular',
    padding: 1,
    width: '100%',
  },
  formulario: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: 20,
  },
});