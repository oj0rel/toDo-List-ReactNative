import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export const Formulario = ({
    value, onChangeText, title, onPress
}) => {
//   const [texto, setTexto] = useState("");
//   const [lista, setLista] = useState([]);
  
//   function pegarTexto(entradaDeTexto) {
//     setTexto(entradaDeTexto)
//   }

//   function adicionarNaLista() {
//     setLista([...lista, texto])
//   }

  return (
    <View style={styles.formulario}>
        <TextInput style={styles.input}
            placeholder="Digite uma tarefa"
            onChangeText={onChangeText}
            value={value}
        />


        <TouchableOpacity
            style={styles.botao}
            onPress={onPress}>
               <Text style={styles.botaoTexto}>{title}</Text> 
        </TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({
  formulario: {
    display: "flex",
    justifyContent: "center",
    marginTop: 20,
    flexDirection: "row",
  },
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
    backgroundColor: '#F6F1D1',
  },
  botao: {
    backgroundColor: '#F6F1D1',
    justifyContent: "center"
  },
  botaoTexto: {
    textAlign: "center",
    
  },
});
