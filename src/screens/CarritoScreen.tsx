import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image, Alert } from "react-native";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function CarritoScreen() {
  const { cart, removeOne, removeItem, clearCart, getTotal } = useContext(CartContext);

  const handleBuy = () => {
    if (cart.length === 0) {
      Alert.alert("Carrito vacío", "Agrega productos antes de comprar.");
      return;
    }

      // Simulación de compra
      Alert.alert(
      "Compra realizada con éxito",
      "Notificaremos cuando el producto esté en camino.",
      [
        { text: "OK", onPress: () => clearCart() }
      ],
      { cancelable: false } // Evita que se cierre tocando fuera
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi Carrito</Text>

      {cart.length === 0 ? (
        <Text style={styles.empty}>Tu carrito está vacío</Text>
      ) : (
        <FlatList
          data={cart}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Image source={item.image} style={styles.img} />

              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>${item.price} c/u</Text>
                <Text style={styles.qty}>Cantidad: {item.quantity}</Text>
              </View>

              <TouchableOpacity
                onPress={() => removeOne(item.id)}
                style={styles.smallBtn}
              >
                <Text style={styles.smallBtnText}>-1</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => removeItem(item.id)}
                style={[styles.smallBtn, { backgroundColor: "#E74C3C", marginLeft: 6 }]}
              >
                <Text style={styles.smallBtnText}>X</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}

      {cart.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.total}>Total: ${getTotal()}</Text>

          <TouchableOpacity style={styles.buyButton} onPress={handleBuy}>
            <Text style={styles.buyText}>Comprar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.clearBtn} onPress={clearCart}>
            <Text style={styles.clearText}>Vaciar carrito</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    marginBottom: 20,
    color: "#ff4444",
  },
  empty: {
    textAlign: "center",
    fontSize: 18,
    color: "#555",
    marginTop: 50,
  },
  item: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#00000010",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  img: {
    width: 60,
    height: 60,
    borderRadius: 12,
    marginRight: 12,
  },
  name: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 16,
  },
  price: {
    color: "#000000ff",
    fontFamily: "Poppins_700Bold",
    marginTop: 4,
  },
  qty: {
    color: "#666",
    marginTop: 6,
  },
  smallBtn: {
    backgroundColor: "#2980b9",
    padding: 8,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  smallBtnText: {
    color: "#fff",
    fontWeight: "700",
  },
  footer: {
    paddingVertical: 20,
    borderTopWidth: 1,
    borderColor: "#ddd",
    marginTop: 10,
  },
  total: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },
  buyButton: {
    backgroundColor: "#1dc934ff",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
  },
  buyText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  clearBtn: {
    backgroundColor: "#E74C3C",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  clearText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
