import * as Font from "expo-font";
import { useState, useEffect } from "react";

export default function useFonts() {
    const [fontsLoaded, setFontsLoaded] = useState(false);

    useEffect(() => {
        async function loadFonts() {
            try {
                await Font.loadAsync({
                    "Orbitron-Regular": require("../assets/fonts/Orbitron-Regular.ttf"),
                    "Orbitron-Bold": require("../assets/fonts/Orbitron-Bold.ttf"),
                    "Orbitron-Black": require("../assets/fonts/Orbitron-Black.ttf"),
                });
                setFontsLoaded(true);
            } catch (error) {
                console.warn("Erreur chargement polices:", error);
                setFontsLoaded(true); // on continue même sans police
            }
        }
        loadFonts();
    }, []);

    return fontsLoaded;
}
