import React, { Component } from 'react'
import { CartContext } from './src/CartContext';

export default class Cart extends Component {
   static contextType = CartContext;

  render() {
    const { cartItems, removeFromCart } = this.context;

    return (
      <div>
        <h2>Shopping Cart</h2>

        {cartItems.map(item => (
          <div key={item.id}>
            <p>
              {item.name} - ₹{item.price}
            </p>

            <p>Quantity: {item.quantity}</p>

            <button
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    );
  }
}

