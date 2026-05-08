import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import games from "../data/games";
import GameCard from "../components/GameCard";

// Jeux aléatoires pour les tendances
const trendingGames = [...games].sort(() => 0.5 - Math.random()).slice(0, 8);

// Jeux en réduction (ceux qui ont originalPrice > price)
const discountedGames = games.filter((game) => game.originalPrice && game.originalPrice > game.price).slice(0, 6);

// 7 genres (avec actualGenre correspondant)
const genresList = [
    { title: "ACTION", actualGenre: "Action" },
    { title: "RPG", actualGenre: "RPG" },
    { title: "SPORT", actualGenre: "Sport" },
    { title: "FPS", actualGenre: "FPS" },
    { title: "COMBAT", actualGenre: "Combat" },
    { title: "SURVIVAL", actualGenre: "Survival Horror" },
    { title: "AVENTURE", actualGenre: "Action Adventure" },
];

export default function HomeScreen() {
    const navigation = useNavigation();

    const handleGenrePress = (genre) => {
        navigation.navigate("Catalogue", { screen: "CatalogueList", params: { initialGenre: genre } });
    };

    const handleSeeMore = () => {
        navigation.navigate("Catalogue");
    };

    return (
        <View style={styles.container}>
            {/* Bulles dorées */}
            <View style={[styles.bubble, styles.bubble1]} />
            <View style={[styles.bubble, styles.bubble2]} />
            <View style={[styles.bubble, styles.bubble3]} />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {/* Hero */}
                <View style={styles.hero}>
                    <Text style={styles.heroTitle}>ReyGaming</Text>
                    <Text style={styles.heroSubtitle}>Jeux PC, PlayStation, Xbox au meilleur prix</Text>
                    <TouchableOpacity style={styles.heroButton} onPress={() => navigation.navigate("Catalogue")}>
                        <Text style={styles.heroButtonText}>Voir le catalogue</Text>
                    </TouchableOpacity>
                </View>

                {/* Section Tendances */}
                <Text style={styles.sectionTitle}>Tendances</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
                    {trendingGames.map((game) => (
                        <View key={game.id} style={styles.horizontalItem}>
                            <GameCard game={game} onPress={() => navigation.navigate("Catalogue", { screen: "GameDetail", params: { game } })} />
                        </View>
                    ))}
                    {/* Carte Voir Plus */}
                    <TouchableOpacity style={styles.seeMoreCard} onPress={handleSeeMore}>
                        <Text style={styles.seeMoreText}>Voir Plus</Text>
                    </TouchableOpacity>
                </ScrollView>

                {/* Section En Réduction */}
                <Text style={styles.sectionTitle}>En Réduction</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
                    {discountedGames.map((game) => (
                        <View key={game.id} style={styles.horizontalItem}>
                            <GameCard game={game} onPress={() => navigation.navigate("Catalogue", { screen: "GameDetail", params: { game } })} />
                        </View>
                    ))}
                    {/* Carte Voir Plus */}
                    <TouchableOpacity style={styles.seeMoreCard} onPress={handleSeeMore}>
                        <Text style={styles.seeMoreText}>Voir Plus</Text>
                    </TouchableOpacity>
                </ScrollView>

                {/* Section Genres populaires */}
                <Text style={styles.sectionTitle}>Genres populaires</Text>
                <View style={styles.genresWrapper}>
                    <View style={styles.genresContainer}>
                        {genresList.map((genre, index) => (
                            <TouchableOpacity key={genre.title} style={[styles.genreCard, index === genresList.length - 1 && genresList.length % 2 === 1 ? styles.lastGenreCentered : null]} onPress={() => handleGenrePress(genre.actualGenre)}>
                                <Text style={styles.genreText}>{genre.title}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#0b0b0f" },
    scrollContent: { paddingBottom: 40 },
    bubble: { position: "absolute", backgroundColor: "#eab308", opacity: 0.12, borderRadius: 9999 },
    bubble1: { width: 300, height: 300, top: -100, left: -80 },
    bubble2: { width: 250, height: 250, bottom: 100, right: -80 },
    bubble3: { width: 200, height: 200, top: 400, left: "30%" },
    hero: { alignItems: "center", marginTop: 30, marginBottom: 30, paddingHorizontal: 20 },
    heroTitle: { fontFamily: "Orbitron-Bold", fontSize: 40, color: "#eab308", marginBottom: 12 },
    heroSubtitle: { fontSize: 16, color: "#ccc", textAlign: "center", marginBottom: 20 },
    heroButton: { backgroundColor: "#eab308", paddingHorizontal: 32, paddingVertical: 12, borderRadius: 40 },
    heroButtonText: { color: "#000", fontWeight: "bold", fontSize: 16 },
    sectionTitle: { fontSize: 22, fontFamily: "Orbitron-Bold", color: "#fff", marginLeft: 20, marginTop: 20, marginBottom: 15 },
    horizontalScroll: { paddingLeft: 20 },
    horizontalItem: { width: 180, marginRight: 15 },
    seeMoreCard: { width: 150, height: 250, backgroundColor: "#1a1a1a", borderRadius: 15, justifyContent: "center", alignItems: "center", marginRight: 15, borderWidth: 1, borderColor: "#eab30850" },
    seeMoreText: { color: "#eab308", fontFamily: "Orbitron-Bold", fontSize: 18 },
    genresWrapper: { alignItems: "center", marginTop: 10 },
    genresContainer: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 12, paddingHorizontal: 20 },
    genreCard: { backgroundColor: "#1a1a1a", paddingVertical: 12, paddingHorizontal: 20, borderRadius: 40, borderWidth: 1, borderColor: "#eab30850", margin: 4 },
    lastGenreCentered: { alignSelf: "center", marginHorizontal: "auto" },
    genreText: { color: "#eab308", fontWeight: "bold", fontSize: 14 },
});
