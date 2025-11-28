import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function CartButton({ navigation }: any) {
  const { cart } = useContext(CartContext);

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={() => navigation.navigate("Carrito")}
    >
      <Text style={styles.text}>🛒 {cart.length}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    marginRight: 12,
    padding: 6,
    backgroundColor: "#222",
    borderRadius: 8,
  },
  text: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
