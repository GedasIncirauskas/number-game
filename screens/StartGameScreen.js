import { TextInput, View, StyleSheet } from "react-native";
import PrimaryButton from "../components/PrimaryButton";

function StartGameScreen() {
  return (
    <View style={styles.inputContainer}>
      <TextInput placeholder="Enter" />
      <PrimaryButton onClick={() => {}}>Reset</PrimaryButton>
      <PrimaryButton onClick={() => {}}>Confirm</PrimaryButton>
    </View>
  );
}

export default StartGameScreen;

const styles = StyleSheet.create({
  inputContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: 100,
    backgroundColor: "#72063c",
  },
});
