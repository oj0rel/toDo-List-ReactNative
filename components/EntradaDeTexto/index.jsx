import React from "react";
import { StyleSheet, TextInput, View } from "react-native";

export const EntradaDeTexto = () => {
  const [text, onChangeText] = React.useState("Useless Text");

  return (
    <View>
      <TextInput
        style={styles.input}
        onChangeText={onChangeText}
        value={text}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
    color: '#fff'
  },
});
