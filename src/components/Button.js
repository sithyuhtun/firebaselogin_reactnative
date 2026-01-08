import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function Button({ title, onPress }) {
  return (
    <TouchableOpacity style={styles.btn} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: "#1976D2",
    padding: 12,
    borderRadius: 8,
    marginVertical: 5,
  },
  text: { color: "#fff", fontWeight: "bold", textAlign: "center" },
});
