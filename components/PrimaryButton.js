import { Text, Pressable, StyleSheet } from "react-native";

function PrimaryButton({ children, onClick }) {
  return (
    <Pressable onPress={onClick} style={styles.button}>
      <Text style={styles.buttonText}>{children}</Text>
    </Pressable>
  );
}

export default PrimaryButton;

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#72063c",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 28,
    margin: 4,
    elevation: 2,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});
