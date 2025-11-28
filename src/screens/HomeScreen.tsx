import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen({ navigation }: any) {
  return (
    <ImageBackground
      source={require("../../assets/img/bebidas.webp")}
      style={styles.bg}
      blurRadius={2}
    >
      <View style={styles.overlay} />

      <View style={styles.container}>
        <Text style={styles.title}>SodaShop</Text>
        <Text style={styles.subtitle}>Refrescos fríos, sabor garantizado 🧊</Text>

        <TouchableOpacity
          style={styles.mainButton}
          onPress={() => navigation.navigate("Catálogo")}
        >
          <Ionicons name="list" size={24} color="#fff" />
          <Text style={styles.mainButtonText}>Ver Catálogo</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate("Carrito")}
        >
          <Ionicons name="cart" size={24} color="#ff4444" />
          <Text style={styles.secondaryButtonText}>Mi Carrito</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },
  title: {
    color: "#fff",
    fontSize: 42,
    fontWeight: "900",
    marginBottom: 10,
    textShadowColor: "#000",
    textShadowRadius: 8,
  },
  subtitle: {
    fontSize: 18,
    color: "#f0f0f0",
    marginBottom: 50,
    textAlign: "center",
  },
  mainButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#ff4444",
    paddingVertical: 14,
    paddingHorizontal: 25,
    borderRadius: 40,
    elevation: 6,
    marginBottom: 20,
  },
  mainButtonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },
  secondaryButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 14,
    paddingHorizontal: 25,
    backgroundColor: "#fff",
    borderRadius: 40,
  },
  secondaryButtonText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#ff4444",
  },
});
