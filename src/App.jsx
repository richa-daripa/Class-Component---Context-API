import React, { Component } from 'react'
import './App.css'
import CartProvider from './CartContext'
import Product from './Product'
import Cart from '../Cart'

export default class App extends Component {
  render() {
    return (
      <CartProvider>
        <Product/>
        <Cart/>
      </CartProvider>
    )
  }
}

