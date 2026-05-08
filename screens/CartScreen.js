import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from "react-native";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useNavigation } from "@react-navigation/native";

export default function CartScreen() {
    const { cart, removeFromCart, updateQuantity, clearCart, total } = useCart();
    const { user } = useAuth();
    const navigation = useNavigation();
    const [ordered, setOrdered] = useState(false);

    const handleOrder = () => {
        if (!user) {
            navigation.navigate("Login");
            return;
        }
        clearCart();
        setOrdered(true);
    };

    // Timer 10 secondes puis retour à l'état normal (panier vide)
    useEffect(() => {
        if (ordered) {
            const timer = setTimeout(() => {
                setOrdered(false);
            }, 10000);
            return () => clearTimeout(timer);
        }
    }, [ordered]);

    if (ordered) {
        return (
            <View style={styles.thanksContainer}>
                <View style={[styles.bubble, styles.bubble1]} />
                <View style={[styles.bubble, styles.bubble2]} />
                <Text style={styles.thanksTitle}>Merci !</Text>
                <Text style={styles.thanksText}>Merci d'avoir commandé chez ReyGaming.</Text>
                <Text style={styles.thanksSubtext}>Vous allez être redirigé...</Text>
            </View>
        );
    }

    if (cart.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>Votre panier est vide</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={cart}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.cartItem}>
                        <Image source={{ uri: item.image }} style={styles.itemImage} />
                        <View style={styles.itemInfo}>
                            <Text style={styles.itemTitle}>{item.title}</Text>
                            <Text style={styles.itemPrice}>{item.price}€</Text>
                        </View>
                        <View style={styles.quantityControl}>
                            <TouchableOpacity onPress={() => updateQuantity(item.id, (item.quantity || 1) - 1)} style={styles.qtyButton}>
                                <Text style={styles.qtyButtonText}>-</Text>
                            </TouchableOpacity>
                            <Text style={styles.qtyValue}>{item.quantity || 1}</Text>
                            <TouchableOpacity onPress={() => updateQuantity(item.id, (item.quantity || 1) + 1)} style={styles.qtyButton}>
                                <Text style={styles.qtyButtonText}>+</Text>
                            </TouchableOpacity>
                        </View>
                        <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.removeButton}>
                            <Text style={styles.removeText}>✕</Text>
                        </TouchableOpacity>
                    </View>
                )}
                contentContainerStyle={styles.list}
            />
            <View style={styles.footer}>
                <Text style={styles.totalText}>
                    Total : <Text style={styles.totalAmount}>{total.toFixed(2)}€</Text>
                </Text>
                <TouchableOpacity style={styles.orderButton} onPress={handleOrder}>
                    <Text style={styles.orderButtonText}>Commander</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#0b0b0f" },
    list: { padding: 15, paddingBottom: 100 },
    cartItem: { flexDirection: "row", alignItems: "center", backgroundColor: "#111", borderRadius: 16, padding: 12, marginBottom: 12, borderWidth: 0.5, borderColor: "#eab30830" },
    itemImage: { width: 60, height: 80, borderRadius: 12, marginRight: 12 },
    itemInfo: { flex: 1 },
    itemTitle: { color: "#fff", fontWeight: "bold", fontSize: 16 },
    itemPrice: { color: "#eab308", marginTop: 6 },
    quantityControl: { flexDirection: "row", alignItems: "center", marginRight: 12 },
    qtyButton: { width: 32, height: 32, backgroundColor: "#1a1a1a", borderRadius: 8, alignItems: "center", justifyContent: "center", borderWidth: 0.5, borderColor: "#eab30850" },
    qtyButtonText: { color: "#eab308", fontSize: 18, fontWeight: "bold" },
    qtyValue: { color: "#fff", marginHorizontal: 10, fontSize: 16 },
    removeButton: { width: 32, height: 32, borderRadius: 8, backgroundColor: "#eab30820", alignItems: "center", justifyContent: "center" },
    removeText: { color: "#eab308", fontWeight: "bold", fontSize: 16 },
    footer: { position: "absolute", bottom: 0, left: 0, right: 0, backgroundColor: "#111", padding: 15, borderTopWidth: 1, borderTopColor: "#eab30830", flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    totalText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
    totalAmount: { color: "#eab308" },
    orderButton: { backgroundColor: "#eab308", paddingVertical: 10, paddingHorizontal: 25, borderRadius: 40 },
    orderButtonText: { color: "#000", fontWeight: "bold", fontSize: 16 },
    emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0b0b0f" },
    emptyText: { color: "#eab308", fontSize: 20, fontFamily: "Orbitron-Bold", opacity: 0.6 },
    thanksContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0b0b0f", padding: 20 },
    thanksTitle: { fontSize: 36, fontFamily: "Orbitron-Bold", color: "#eab308", marginBottom: 20 },
    thanksText: { fontSize: 18, color: "#fff", textAlign: "center", marginBottom: 10 },
    thanksSubtext: { fontSize: 14, color: "#aaa", textAlign: "center" },
    bubble: { position: "absolute", backgroundColor: "#eab308", opacity: 0.12, borderRadius: 9999 },
    bubble1: { width: 250, height: 250, top: -80, left: -60 },
    bubble2: { width: 200, height: 200, bottom: -50, right: -50 },
});
