import { Formulario } from '@/components/Formulario';
import { Lista } from '@/components/Lista';
import { Titulo } from '@/components/Titulo';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

export default function Index() {
  const [texto, setTexto] = useState("");
  const [lista, setLista] = useState<string[]>([]);

  function adicionarItem() {
    if (texto.trim().length === 0) {
      return;
    }

    setLista(itensAnteriores => [...itensAnteriores, texto]);
    setTexto("");
  }

  return (
    <View style={styles.container}>
        
        <View style={styles.todoList}>
            <Titulo />

            <Formulario
              title="ADICIONAR"
              value={texto}
              onChangeText={setTexto}
              onPress={adicionarItem}
            />

            <Lista data={lista} />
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
});