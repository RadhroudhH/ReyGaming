import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, Modal, ScrollView, useWindowDimensions } from "react-native";
import { useRoute } from "@react-navigation/native";
import games from "../data/games";
import GameCard from "../components/GameCard";

export default function CatalogueScreen({ navigation }) {
    const route = useRoute();
    const initialGenre = route.params?.initialGenre || "all";
    const { width } = useWindowDimensions();
    const cardWidth = (width - 40) / 2; // Pour uniformiser les cartes

    const [search, setSearch] = useState("");
    const [platform, setPlatform] = useState("all");
    const [genre, setGenre] = useState(initialGenre);
    const [modalVisible, setModalVisible] = useState(false);

    useEffect(() => {
        if (initialGenre !== "all") setGenre(initialGenre);
    }, [initialGenre]);

    const genres = [...new Set(games.map((g) => g.genre))];
    const platforms = ["all", "PC", "PS5", "Xbox"];

    const filteredGames = games.filter((game) => {
        const matchTitle = game.title.toLowerCase().includes(search.toLowerCase());
        const matchPlatform = platform === "all" || game.platform === platform;
        const matchGenre = genre === "all" || game.genre.toLowerCase() === genre.toLowerCase();
        return matchTitle && matchPlatform && matchGenre;
    });

    const renderGame = ({ item }) => (
        <View style={{ width: cardWidth, marginBottom: 15 }}>
            <GameCard game={item} onPress={() => navigation.navigate("GameDetail", { game: item })} />
        </View>
    );

    return (
        <View style={styles.container}>
            {/* Barre de recherche et filtres */}
            <View style={styles.filterBar}>
                <TextInput style={styles.searchInput} placeholder="Rechercher un jeu..." placeholderTextColor="#888" value={search} onChangeText={setSearch} />
                <TouchableOpacity style={styles.filterButton} onPress={() => setModalVisible(true)}>
                    <Text style={styles.filterButtonText}>Filtres</Text>
                </TouchableOpacity>
            </View>

            {/* Modal pour les filtres */}
            <Modal visible={modalVisible} animationType="slide" transparent>
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Filtrer par plateforme</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.modalScroll}>
                            {platforms.map((p) => (
                                <TouchableOpacity key={p} style={[styles.filterChip, platform === p && styles.filterChipActive]} onPress={() => setPlatform(p)}>
                                    <Text style={[styles.filterChipText, platform === p && styles.filterChipTextActive]}>{p === "all" ? "Toutes" : p}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                        <Text style={styles.modalTitle}>Filtrer par genre</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.modalScroll}>
                            {["all", ...genres].map((g) => (
                                <TouchableOpacity key={g} style={[styles.filterChip, genre === g && styles.filterChipActive]} onPress={() => setGenre(g)}>
                                    <Text style={[styles.filterChipText, genre === g && styles.filterChipTextActive]}>{g === "all" ? "Tous" : g}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                        <TouchableOpacity style={styles.closeModalButton} onPress={() => setModalVisible(false)}>
                            <Text style={styles.closeModalText}>Fermer</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            {/* Grille des jeux - 2 colonnes de largeur égale */}
            <FlatList data={filteredGames} keyExtractor={(item) => item.id.toString()} renderItem={renderGame} numColumns={2} columnWrapperStyle={styles.row} contentContainerStyle={styles.list} showsVerticalScrollIndicator={false} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#0b0b0f", paddingTop: 10 },
    filterBar: { flexDirection: "row", paddingHorizontal: 15, marginBottom: 15, gap: 10 },
    searchInput: { flex: 1, backgroundColor: "#111", borderRadius: 30, paddingHorizontal: 15, color: "#fff", borderWidth: 0.5, borderColor: "#eab30830" },
    filterButton: { backgroundColor: "#1a1a1a", paddingHorizontal: 20, borderRadius: 30, justifyContent: "center", borderWidth: 0.5, borderColor: "#eab30850" },
    filterButtonText: { color: "#eab308", fontWeight: "bold" },
    row: { justifyContent: "space-between", paddingHorizontal: 15 },
    list: { paddingBottom: 80 },
    modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.7)", justifyContent: "center", alignItems: "center" },
    modalContent: { backgroundColor: "#111", width: "90%", borderRadius: 20, padding: 20, borderWidth: 1, borderColor: "#eab30830" },
    modalTitle: { color: "#fff", fontFamily: "Orbitron-Bold", marginTop: 10, marginBottom: 10 },
    modalScroll: { flexDirection: "row", marginBottom: 15 },
    filterChip: { backgroundColor: "#1a1a1a", paddingHorizontal: 15, paddingVertical: 8, borderRadius: 30, marginRight: 10, borderWidth: 0.5, borderColor: "#eab30850" },
    filterChipActive: { backgroundColor: "#eab308" },
    filterChipText: { color: "#ccc" },
    filterChipTextActive: { color: "#000", fontWeight: "bold" },
    closeModalButton: { backgroundColor: "#eab308", padding: 12, borderRadius: 30, alignItems: "center", marginTop: 20 },
    closeModalText: { color: "#000", fontWeight: "bold" },
});
