import React from "react";
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from "react-native";
import { useCart } from "../context/CartContext";
import games from "../data/games";
import GameCard from "../components/GameCard";

export default function GameDetailScreen({ route, navigation }) {
    const { game } = route.params;
    const { addToCart, isInCart } = useCart();

    const hasDiscount = game.originalPrice && game.originalPrice > game.price;
    const discountPercent = hasDiscount ? Math.round((1 - game.price / game.originalPrice) * 100) : null;

    const similarGames = games.filter((g) => g.genre === game.genre && g.id !== game.id).slice(0, 5);
    const alreadyInCart = isInCart(game.id);

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <Image source={{ uri: game.image }} style={styles.image} />
            <View style={styles.info}>
                <Text style={styles.genreBadge}>{game.genre}</Text>
                <Text style={styles.title}>{game.title}</Text>
                <Text style={styles.platform}>Plateforme : {game.platform}</Text>
                <Text style={styles.description}>{game.description}</Text>
                <View style={styles.priceRow}>
                    <Text style={styles.price}>{game.price}€</Text>
                    {hasDiscount && <Text style={styles.oldPrice}>{game.originalPrice}€</Text>}
                </View>

                {alreadyInCart ? (
                    <View style={styles.alreadyInCart}>
                        <Text style={styles.alreadyInCartText}>✓ Déjà dans le panier</Text>
                    </View>
                ) : (
                    <TouchableOpacity style={styles.addButton} onPress={() => addToCart(game)}>
                        <Text style={styles.addButtonText}>Ajouter au panier</Text>
                    </TouchableOpacity>
                )}
            </View>

            {similarGames.length > 0 && (
                <View style={styles.similarSection}>
                    <Text style={styles.similarTitle}>Vous pourriez aussi aimer</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        {similarGames.map((sg) => (
                            <View key={sg.id} style={styles.similarCard}>
                                <GameCard game={sg} onPress={() => navigation.replace("GameDetail", { game: sg })} />
                            </View>
                        ))}
                    </ScrollView>
                </View>
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#0b0b0f" },
    image: { width: "100%", height: 400, resizeMode: "cover" },
    info: { padding: 20 },
    genreBadge: { backgroundColor: "#eab30820", alignSelf: "flex-start", paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20, color: "#eab308", marginBottom: 10, overflow: "hidden" },
    title: { fontSize: 28, fontFamily: "Orbitron-Bold", color: "#fff", marginBottom: 8 },
    platform: { fontSize: 16, color: "#aaa", marginBottom: 15 },
    description: { fontSize: 14, color: "#ccc", lineHeight: 22, marginBottom: 20 },
    priceRow: { flexDirection: "row", alignItems: "baseline", marginBottom: 25 },
    price: { fontSize: 28, fontWeight: "bold", color: "#eab308", marginRight: 12 },
    oldPrice: { fontSize: 18, color: "#666", textDecorationLine: "line-through" },
    addButton: { backgroundColor: "#eab308", paddingVertical: 14, borderRadius: 40, alignItems: "center" },
    addButtonText: { color: "#000", fontWeight: "bold", fontSize: 18 },
    alreadyInCart: { backgroundColor: "#1a1a1a", paddingVertical: 14, borderRadius: 40, alignItems: "center", borderWidth: 1, borderColor: "#eab30850" },
    alreadyInCartText: { color: "#eab308", fontWeight: "bold", fontSize: 18 },
    similarSection: { marginTop: 30, marginBottom: 40, paddingLeft: 20 },
    similarTitle: { fontSize: 20, fontFamily: "Orbitron-Bold", color: "#fff", marginBottom: 15 },
    similarCard: { width: 180, marginRight: 15 },
});
