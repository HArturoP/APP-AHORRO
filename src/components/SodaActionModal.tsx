import { View, Text, Modal, TouchableOpacity, StyleSheet, Image } from "react-native";
import { CartContext } from "../context/CartContext";
import { useContext } from "react";

interface Props {
  visible: boolean;
  onClose: () => void;
  soda: any;
}

export default function SodaActionModal({ visible, onClose, soda }: Props) {
  const { addToCart, removeOne, removeItem } = useContext(CartContext);

  if (!soda) return null;

  return (
    <Modal transparent animationType="fade" visible={visible}>
      <View style={styles.overlay}>

        <View style={styles.card}>
          <Image source={soda.image} style={styles.image} />

          <Text style={styles.name}>{soda.name}</Text>
          <Text style={styles.price}>${soda.price}</Text>

          {/* ADD */}
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#27ae60" }]}
            onPress={() => {
              addToCart({ ...soda, quantity: 1 });
              onClose();
            }}
          >
            <Text style={styles.btnText}>➕ Agregar al carrito</Text>
          </TouchableOpacity>

          {/* REMOVE ONE */}
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#2980b9" }]}
            onPress={() => {
              removeOne(soda.id);
              onClose();
            }}
          >
            <Text style={styles.btnText}>➖ Quitar 1</Text>
          </TouchableOpacity>

          {/* REMOVE ALL */}
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#c0392b" }]}
            onPress={() => {
              removeItem(soda.id);
              onClose();
            }}
          >
            <Text style={styles.btnText}>❌ Eliminar del carrito</Text>
          </TouchableOpacity>

          {/* CLOSE */}
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeText}>Cerrar</Text>
          </TouchableOpacity>

        </View>

      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  card: {
    width: "80%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
  },
  image: { width: 90, height: 90, marginBottom: 10, borderRadius: 10 },
  name: { fontSize: 20, fontWeight: "bold" },
  price: { fontSize: 16, marginBottom: 20 },

  button: {
    width: "100%",
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },
  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },

  closeBtn: {
    marginTop: 5,
    padding: 10,
  },
  closeText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "bold",
  },
});
