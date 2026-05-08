import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useAuth } from "../context/AuthContext";

export default function SignUpScreen({ navigation }) {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [code, setCode] = useState(["", "", "", ""]);
    const [username, setUsername] = useState("");
    const { login } = useAuth();

    const handleEmailPassword = () => {
        if (!email.includes("@") || password.length < 3) {
            Alert.alert("Erreur", "Email invalide ou mot de passe trop court");
            return;
        }
        setStep(2);
    };

    const handleCodeChange = (index, value) => {
        if (!/^\d?$/.test(value)) return;
        const newCode = [...code];
        newCode[index] = value;
        setCode(newCode);
        if (value && index < 3) {
            // auto focus simplifié
        }
        if (newCode.every((d) => d !== "")) setStep(3);
    };

    const handleUsername = () => {
        if (!username.trim()) {
            Alert.alert("Erreur", "Choisissez un pseudo");
            return;
        }
        login(username);
        navigation.reset({
            index: 0,
            routes: [{ name: "Accueil" }],
        });
    };

    if (step === 1) {
        return (
            <View style={styles.container}>
                <View style={styles.card}>
                    <Text style={styles.title}>Créer un compte</Text>
                    <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#888" value={email} onChangeText={setEmail} keyboardType="email-address" />
                    <TextInput style={styles.input} placeholder="Mot de passe" placeholderTextColor="#888" secureTextEntry value={password} onChangeText={setPassword} />
                    <TouchableOpacity style={styles.button} onPress={handleEmailPassword}>
                        <Text style={styles.buttonText}>Continuer</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    if (step === 2) {
        return (
            <View style={styles.container}>
                <View style={styles.card}>
                    <Text style={styles.title}>Vérification</Text>
                    <Text style={styles.subtitle}>Un code à 4 chiffres a été envoyé à {email}</Text>
                    <View style={styles.codeContainer}>
                        {code.map((digit, i) => (
                            <TextInput key={i} style={styles.codeInput} maxLength={1} keyboardType="numeric" placeholderTextColor="#888" value={digit} onChangeText={(v) => handleCodeChange(i, v)} />
                        ))}
                    </View>
                    <Text style={styles.hint}>(n'importe quel code marche - démo)</Text>
                </View>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>Choisissez votre pseudo</Text>
                <TextInput style={styles.input} placeholder="Pseudo" placeholderTextColor="#888" value={username} onChangeText={setUsername} />
                <TouchableOpacity style={styles.button} onPress={handleUsername}>
                    <Text style={styles.buttonText}>Créer mon compte</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#0b0b0f", justifyContent: "center", alignItems: "center" },
    card: { backgroundColor: "#111", width: "85%", borderRadius: 30, padding: 25, borderWidth: 1, borderColor: "#eab30830" },
    title: { fontFamily: "Orbitron-Bold", fontSize: 28, color: "#eab308", textAlign: "center", marginBottom: 20 },
    subtitle: { color: "#ccc", textAlign: "center", marginBottom: 20 },
    input: {
        backgroundColor: "#1a1a1a",
        borderRadius: 30,
        paddingHorizontal: 20,
        paddingVertical: 12,
        color: "#fff", // texte saisi en blanc
        marginBottom: 15,
        borderWidth: 0.5,
        borderColor: "#eab30850",
    },
    button: { backgroundColor: "#eab308", borderRadius: 30, paddingVertical: 12, alignItems: "center", marginTop: 10 },
    buttonText: { color: "#000", fontWeight: "bold", fontSize: 16 }, // noir pour contraste
    codeContainer: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
    codeInput: {
        backgroundColor: "#1a1a1a",
        width: 60,
        height: 60,
        textAlign: "center",
        fontSize: 24,
        borderRadius: 15,
        color: "#fff", // chiffres blancs
        borderWidth: 0.5,
        borderColor: "#eab30850",
    },
    hint: { color: "#666", textAlign: "center", fontSize: 12 },
});
