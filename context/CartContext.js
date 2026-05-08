import React, { createContext, useState, useContext } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const addToCart = (game) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.id === game.id);
            if (existing) {
                return prev.map((item) => (item.id === game.id ? { ...item, quantity: item.quantity + 1 } : item));
            }
            return [...prev, { ...game, quantity: 1 }];
        });
    };

    const removeFromCart = (gameId) => {
        setCart((prev) => prev.filter((item) => item.id !== gameId));
    };

    const updateQuantity = (gameId, quantity) => {
        if (quantity < 1) {
            removeFromCart(gameId);
            return;
        }
        setCart((prev) => prev.map((item) => (item.id === gameId ? { ...item, quantity } : item)));
    };

    const clearCart = () => setCart([]);

    const total = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
    const itemCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

    // Vérifie si un jeu est déjà dans le panier
    const isInCart = (gameId) => cart.some((item) => item.id === gameId);

    return <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, total, itemCount, isInCart }}>{children}</CartContext.Provider>;
};
