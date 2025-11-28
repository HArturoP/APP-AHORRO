import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { useContext } from "react";
import { SizeContext } from "../context/SizeContext";

export default function HeaderSizeButton() {
  const { size, setSize } = useContext(SizeContext);

  const cycleSize = () => {
    if (size === "small") setSize("medium");
    else if (size === "medium") setSize("large");
    else setSize("small");
  };

  const getLabel = () => {
    if (size === "small") return "S";
    if (size === "medium") return "M";
    return "L";
  };

  return (
    <TouchableOpacity
      onPress={cycleSize}
      style={[
        styles.button,
        size === "small" && styles.smallBtn,
        size === "medium" && styles.mediumBtn,
        size === "large" && styles.largeBtn,
      ]}
    >
      <Text style={styles.text}>{getLabel()}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginRight: 12,
  },

  text: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },

  smallBtn: { backgroundColor: "#3498db" },
  mediumBtn: { backgroundColor: "#27ae60" },
  largeBtn: { backgroundColor: "#e67e22" },
});
