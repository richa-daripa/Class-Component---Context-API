import { createContext } from "react";
import React, { Component } from 'react'

export const CartContext = createContext();

export default class CartProvider extends Component {
    state = {
        cartItems: []
    }

    addToCart = (productObj) => {
        this.setState((prev) => {
            const existItem = prev.cartItems.find(item => item.id === productObj.id);

            if (existItem) {
                return {
                    cartItems: prev.cartItems.map(item => item.id === productObj.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                    )
                }
            }

            return {
                cartItems: [
                    ...prev.cartItems,
                    { ...productObj, quantity: 1 }]
            }
        });
    }

    removeFromCart = (productId) => {
        this.setState((prev) => ({
            cartItems: prev.cartItems.filter(item => item.id !== productId)
        }))
    }

    render() {
        return (
            <CartContext.Provider
                value={{
                    cartItems: this.state.cartItems,
                    addToCart: this.addToCart,
                    removeFromCart: this.removeFromCart
                }}
            >
                {this.props.children}
            </CartContext.Provider>
        )
    }
}

