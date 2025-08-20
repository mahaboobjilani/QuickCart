
import React from 'react'
import { useCart } from '../context/CartContext'

import '../styles/UserCart.css'

const UserCart = () => {

    const { cartItems, addToCart, removeFromCart } = useCart()


    return (
        <>
            <div className="cart-container">
                <h2 className="y-cart">🛒 Your Cart</h2>

                {cartItems.length === 0 ? (
                    <p className="empty">Your Cart is Empty</p>
                ) : (
                    <div className="cart-items-wrapper">
                        {cartItems.map((item) => (
                            <div className="cart-section" key={item.id}>
                                <div className="cart-img">
                                    <img src={item.image} alt={item.product} />
                                </div>

                                <div className="cart-details">
                                    <h3 className="product-title">{item.product}</h3>
                                    <p className="product-model">Model: {item.model}</p>
                                    <p className="product-price">₹{item.price}</p>

                                    
                                </div>

                                <button className="removeBtn" onClick={() => removeFromCart(item.id)}>
                                    ❌ Remove
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

        </>

    )
}

export default UserCart