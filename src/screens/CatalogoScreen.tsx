import { useState, useEffect, useContext } from "react";
import { View, TouchableOpacity, Text, StyleSheet, FlatList } from "react-native";
import { sodas } from "../data/sodas";
import SodaCard from "../components/SodaCard";
import { SizeContext } from "../context/SizeContext";

export default function CatalogoScreen({ route }: any) {
  const { size: cardSize } = useContext(SizeContext);

  const initialCategory = route?.params?.category || "todos";
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [filteredData, setFilteredData] = useState<any[]>([]);

  const filterByCategory = (cat: string) => {
    setSelectedCategory(cat);

    switch (cat) {
      case "todos":
        setFilteredData(sodas);
        break;
      case "coca":
        setFilteredData(
          sodas.filter(
            (s) =>
              s.name.includes("Coca") &&
              !s.name.includes("Zero") &&
              !s.name.includes("Light")
          )
        );
        break;
      case "sabores":
        setFilteredData(
          sodas.filter(
            (s) =>
              s.name.includes("Fanta") ||
              s.name.includes("Sprite") ||
              s.name.includes("Naranja")
          )
        );
        break;
      case "light":
        setFilteredData(
          sodas.filter((s) => s.name.includes("Zero") || s.name.includes("Light"))
        );
        break;
      default:
        setFilteredData(sodas);
    }
  };

  useEffect(() => {
    filterByCategory(initialCategory);
  }, [initialCategory]);

  return (
    <View style={styles.container}>
      {/* --- Tabs --- */}
      <View style={styles.tabsContainer}>
        {["todos", "coca", "sabores", "light"].map((cat) => {
          let label = "";
          switch (cat) {
            case "todos": label = "Catálogo"; break;
            case "coca": label = "Coca-Cola"; break;
            case "sabores": label = "Sabores"; break;
            case "light": label = "Light / Zero"; break;
          }
          return (
            <TouchableOpacity
              key={cat}
              style={[styles.tabButton, selectedCategory === cat && styles.activeTab]}
              onPress={() => filterByCategory(cat)}
            >
              <Text style={[styles.tabText, selectedCategory === cat && styles.tabTextActive]}>
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* --- Lista de sodas --- */}
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <SodaCard
            id={item.id}
            name={item.name}
            price={item.price}
            image={item.image}
            size={cardSize}
          />
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fafafa",
    padding: 12,
  },
  tabsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 15,
  },
  tabButton: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 10,
    paddingHorizontal: 6,
    backgroundColor: "#ddd",
    borderRadius: 16,
    alignItems: "center",
  },
  activeTab: {
    backgroundColor: "#FF4444",
  },
  tabText: {
    color: "#333",
    fontWeight: "600",
    fontSize: 14,
  },
  tabTextActive: {
    color: "#fff",
    fontWeight: "700",
  },
});
