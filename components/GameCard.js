import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function GameCard({ game, onPress }) {
    const hasDiscount = game.originalPrice && game.originalPrice > game.price;
    const discountPercent = hasDiscount ? Math.round((1 - game.price / game.originalPrice) * 100) : null;

    return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
            <View style={styles.card}>
                <View style={styles.imageContainer}>
                    <Image source={{ uri: game.image }} style={styles.image} />
                    {hasDiscount && (
                        <View style={styles.discountBadge}>
                            <Text style={styles.discountText}>-{discountPercent}%</Text>
                        </View>
                    )}
                </View>
                <View style={styles.info}>
                    <Text style={styles.title} numberOfLines={1}>
                        {game.title}
                    </Text>
                    <Text style={styles.platform}>{game.platform}</Text>
                    <View style={styles.priceRow}>
                        <Text style={styles.price}>{game.price}€</Text>
                        {hasDiscount && <Text style={styles.oldPrice}>{game.originalPrice}€</Text>}
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: { backgroundColor: "#111", borderRadius: 15, overflow: "hidden", marginBottom: 15, borderWidth: 0.5, borderColor: "#eab30830" },
    imageContainer: { position: "relative" },
    image: { width: "100%", height: 230, resizeMode: "cover" },
    discountBadge: { position: "absolute", top: 8, left: 8, backgroundColor: "#eab308", paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
    discountText: { color: "#000", fontWeight: "bold", fontSize: 12 },
    info: { padding: 12 },
    title: { color: "#fff", fontSize: 14, fontWeight: "bold", marginBottom: 4 },
    platform: { color: "#888", fontSize: 12, marginBottom: 8 },
    priceRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline" },
    price: { color: "#eab308", fontWeight: "bold", fontSize: 16 },
    oldPrice: { color: "#666", textDecorationLine: "line-through", fontSize: 12 },
});
