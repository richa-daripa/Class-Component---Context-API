import React, { Component } from 'react'
import { CartContext } from './CartContext'

export default class Product extends Component {

    static contextType = CartContext

    products = [
        { id: 1, name: "Laptop", price: 50000 },
        { id: 2, name: "Mobile", price: 20000 },
        { id: 3, name: "Headphones", price: 2000 }
    ];

    render() {
        return (
            <div>
                <h2>Products</h2>

                {this.products.map(product => (
                    <div key={product.id}>
                        <span>
                            {product.name} - ₹{product.price}
                        </span>

                        <button
                            onClick={() => this.context.addToCart(product)}
                        >
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>
        );
    }
}

