import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import useFonts from "./hooks/useFonts";

import HomeScreen from "./screens/HomeScreen";
import CatalogueScreen from "./screens/CatalogueScreen";
import CartScreen from "./screens/CartScreen";
import GameDetailScreen from "./screens/GameDetailScreen";
import LoginScreen from "./screens/LoginScreen";
import SignUpScreen from "./screens/SignUpScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function CatalogueStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="CatalogueList" component={CatalogueScreen} />
            <Stack.Screen name="GameDetail" component={GameDetailScreen} />
        </Stack.Navigator>
    );
}

function MainTabs() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;
                    if (route.name === "Accueil") iconName = focused ? "home" : "home-outline";
                    else if (route.name === "Catalogue") iconName = focused ? "game-controller" : "game-controller-outline";
                    else if (route.name === "Panier") iconName = focused ? "cart" : "cart-outline";
                    return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: "#eab308",
                tabBarInactiveTintColor: "#666",
                tabBarStyle: { backgroundColor: "#0b0b0f", borderTopColor: "#eab30830", height: 60, paddingBottom: 8 },
                headerStyle: { backgroundColor: "#0b0b0f" },
                headerTintColor: "#eab308",
                headerTitleStyle: { fontFamily: "Orbitron-Bold", fontSize: 20 },
            })}
        >
            <Tab.Screen
                name="Accueil"
                component={HomeScreen}
                options={{ headerShown: false }} // Pas de header sur la page d'accueil
            />
            <Tab.Screen name="Catalogue" component={CatalogueStack} options={{ headerTitle: "ReyGaming", headerShown: true }} />
            <Tab.Screen name="Panier" component={CartScreen} options={{ headerTitle: "ReyGaming", headerShown: true }} />
        </Tab.Navigator>
    );
}

function AuthStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="SignUp" component={SignUpScreen} />
        </Stack.Navigator>
    );
}

function RootNavigator() {
    const { user } = useAuth();
    return user ? <MainTabs /> : <AuthStack />;
}

export default function App() {
    const fontsLoaded = useFonts();
    if (!fontsLoaded) return null;

    return (
        <AuthProvider>
            <CartProvider>
                <NavigationContainer>
                    <RootNavigator />
                </NavigationContainer>
            </CartProvider>
        </AuthProvider>
    );
}
