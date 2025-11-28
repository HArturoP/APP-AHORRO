import { Modal, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

interface Props {
  visible: boolean;
  onClose: () => void;
  soda: any;
}

export default function QuantityModal({ visible, onClose, soda }: Props) {
  const { addToCart } = useContext(CartContext);
  const [qty, setQty] = useState(1);

  if (!soda) return null;

  const increase = () => setQty((prev) => prev + 1);
  const decrease = () => setQty((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAdd = () => {
    addToCart({ ...soda, quantity: qty });
    setQty(1);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.box}>
          <Text style={styles.title}>Seleccionar cantidad</Text>

          {/* CONTADOR */}
          <View style={styles.counter}>
            <TouchableOpacity onPress={decrease} style={styles.counterBtn}>
              <Text style={styles.counterText}>-</Text>
            </TouchableOpacity>

            <Text style={styles.qty}>{qty}</Text>

            <TouchableOpacity onPress={increase} style={styles.counterBtn}>
              <Text style={styles.counterText}>+</Text>
            </TouchableOpacity>
          </View>

          {/* AGREGAR */}
          <TouchableOpacity onPress={handleAdd} style={styles.addBtn}>
            <Text style={styles.addText}>Agregar al carrito</Text>
          </TouchableOpacity>

          {/* CERRAR */}
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Text style={styles.closeText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    width: "80%",
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  counter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 25,
    marginBottom: 25,
  },
  counterBtn: {
    backgroundColor: "#333",
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  counterText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  qty: {
    fontSize: 22,
    fontWeight: "bold",
    minWidth: 40,
    textAlign: "center",
  },
  addBtn: {
    backgroundColor: "#ff4444",
    width: "100%",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
  },
  addText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 17,
  },
  closeBtn: {
    padding: 10,
  },
  closeText: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#333",
  },
});
