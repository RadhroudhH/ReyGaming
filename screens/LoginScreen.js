import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useAuth } from "../context/AuthContext";

export default function LoginScreen({ navigation }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useAuth();

    const handleLogin = () => {
        if (!username.trim() || !password.trim()) {
            Alert.alert("Erreur", "Veuillez remplir tous les champs");
            return;
        }
        login(username);
        // Remplacer tout l'historique par le navigateur principal (Accueil)
        navigation.reset({
            index: 0,
            routes: [{ name: "Accueil" }],
        });
    };

    return (
        <View style={styles.container}>
            <View style={[styles.bubble, styles.bubble1]} />
            <View style={[styles.bubble, styles.bubble2]} />
            <View style={styles.card}>
                <Text style={styles.title}>ReyGaming</Text>
                <Text style={styles.subtitle}>Connectez-vous</Text>
                <TextInput style={styles.input} placeholder="Nom d'utilisateur" placeholderTextColor="#888" value={username} onChangeText={setUsername} />
                <TextInput style={styles.input} placeholder="Mot de passe" placeholderTextColor="#888" secureTextEntry value={password} onChangeText={setPassword} />
                <TouchableOpacity style={styles.button} onPress={handleLogin}>
                    <Text style={styles.buttonText}>Se connecter</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
                    <Text style={styles.link}>Pas encore membre ? Créer un compte</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#0b0b0f", justifyContent: "center", alignItems: "center" },
    bubble: { position: "absolute", backgroundColor: "#eab308", opacity: 0.12, borderRadius: 9999 },
    bubble1: { width: 300, height: 300, top: -100, left: -80 },
    bubble2: { width: 250, height: 250, bottom: -80, right: -80 },
    card: { backgroundColor: "#111", width: "85%", borderRadius: 30, padding: 25, borderWidth: 1, borderColor: "#eab30830" },
    title: { fontFamily: "Orbitron-Bold", fontSize: 32, color: "#eab308", textAlign: "center", marginBottom: 10 },
    subtitle: { color: "#ccc", textAlign: "center", marginBottom: 25 },
    input: { backgroundColor: "#1a1a1a", borderRadius: 30, paddingHorizontal: 20, paddingVertical: 12, color: "#fff", marginBottom: 15, borderWidth: 0.5, borderColor: "#eab30850" },
    button: { backgroundColor: "#eab308", borderRadius: 30, paddingVertical: 12, alignItems: "center", marginTop: 10 },
    buttonText: { color: "#000", fontWeight: "bold", fontSize: 16 },
    link: { color: "#eab308", textAlign: "center", marginTop: 20 },
});
