import { View, Text } from "react-native";

function PrimaryButton({ children, onClick }) {
  return (
    <View>
      <Text>{children}</Text>
    </View>
  );
}

export default PrimaryButton;
