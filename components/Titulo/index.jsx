const { StyleSheet, Text } = require("react-native");

export const Titulo = () => {
  return <Text style={styles.titulo}>Projeto TODO</Text>;
};

const styles = StyleSheet.create({
  titulo: {
    borderBottomWidth: 1,
    borderBottomColor: "rgba(246, 241, 209, 0.5)",
    borderStyle: "solid",
    fontSize: 24,
    fontFamily: "BioRhyme",
    color: "#F6F1D1",
  },
});
