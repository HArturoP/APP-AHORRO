import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./src/screens/HomeScreen";
import CatalogoScreen from "./src/screens/CatalogoScreen";
import CarritoScreen from "./src/screens/CarritoScreen";

import { SizeProvider } from "./src/context/SizeContext";
import { CartProvider } from "./src/context/CartContext";

import HeaderSizeButton from "./src/components/HeaderSizeButtons";
import CartButton from "./src/components/CartButton";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SizeProvider>
      <CartProvider>
        <NavigationContainer>
          <Stack.Navigator>

            <Stack.Screen name="Inicio" component={HomeScreen} />

            <Stack.Screen
              name="Catálogo"
              component={CatalogoScreen}
              options={({ navigation }) => ({
                headerRight: () => (
                  <>
                    <HeaderSizeButton />
                    <CartButton navigation={navigation} />
                  </>
                ),
              })}
            />

            <Stack.Screen
              name="Carrito"
              component={CarritoScreen}
              options={{ title: "Mi Carrito" }}
            />

          </Stack.Navigator>
        </NavigationContainer>
      </CartProvider>
    </SizeProvider>
  );
}
