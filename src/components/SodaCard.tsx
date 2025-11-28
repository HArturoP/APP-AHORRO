import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import LazyImage from "./LazyImage";
import QuantityModal from "./QuantityModal";

interface Props {
  id: number;
  name: string;
  price: number;
  image: any;
  size: "small" | "medium" | "large";
}

export default function SodaCard({ id, name, price, image, size }: Props) {
  const [open, setOpen] = useState(false);

  const sizes = {
    small: { padding: 10, image: 45, font: 14 },
    medium: { padding: 15, image: 60, font: 18 },
    large: { padding: 22, image: 80, font: 22 },
  };

  const layout = sizes[size];
  const sodaObject = { id, name, price, image };

  return (
    <>
      <TouchableOpacity
        onPress={() => setOpen(true)}
        style={[styles.card, { padding: layout.padding }]}
      >
        <LazyImage source={image} size={layout.image} />

        <View style={{ flex: 1 }}>
          <Text style={[styles.name, { fontSize: layout.font }]}>{name}</Text>
          <Text style={[styles.price, { fontSize: layout.font }]}>${price}</Text>
        </View>

        <Text style={styles.tap}>⋮</Text>
      </TouchableOpacity>

      <QuantityModal
        visible={open}
        onClose={() => setOpen(false)}
        soda={sodaObject}
      />
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    borderRadius: 12,
    elevation: 2,
    gap: 15,
  },
  name: { fontWeight: "600" },
  price: { fontWeight: "bold" },

  tap: {
    fontSize: 26,
    marginRight: 10,
    color: "#555",
  },
});
