import React, { useState } from 'react';
import products from '../data/products';
import { useCart } from '../context/CartContext';

function Products() {
    const { cart, addToCart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [purchaseComplete, setPurchaseComplete] = useState(false);

    const buyNow = (product) => {
        setSelectedProduct(product);
    };

    const confirmPurchase = () => {
        setPurchaseComplete(true);
        setSelectedProduct(null);
        clearCart();
        setTimeout(() => setPurchaseComplete(false), 5000);
    };

    return (
        <div className="page products products-bg">
            <div className="products-layout">
                <div className="content-box">
                    <h2>Eco-Friendly Products</h2>
                    <p>
                        Discover our curated selection of sustainable products designed to reduce your environmental impact.
                    </p>

                    {purchaseComplete && (
                        <div className="purchase-success">
                            <h3>Thank you for your purchase!</h3>
                            <p>Your eco-friendly choices make a difference.</p>
                        </div>
                    )}

                    <div className="product-grid">
                        {products.map(product => (
                            <div key={product.id} className="product-card">
                                <div className="product-image-container">
                                    <img src={product.image} alt={product.name} />
                                </div>
                                <h3>{product.name}</h3>
                                <p className="product-price">₹{product.price.toFixed(0)}</p>
                                <p>{product.desc}</p>
                                <div className="product-actions">
                                    <button onClick={() => addToCart(product)}>Add to Cart</button>
                                    <button onClick={() => buyNow(product)}>Buy Now</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="cart-sidebar">
                    <h3>Your Cart ({cart.reduce((a, b) => a + b.quantity, 0)})</h3>
                    {cart.length === 0 ? (
                        <p className="empty-msg">Cart is empty</p>
                    ) : (
                        <>
                            <div className="cart-items-list">
                                {cart.map((item) => (
                                    <div key={item.id} className="sidebar-cart-item">
                                        <img src={item.image} alt={item.name} className="sidebar-item-img" />
                                        <div className="sidebar-item-info">
                                            <h4>{item.name}</h4>
                                            <p className="sidebar-item-price">₹{item.price.toFixed(0)}</p>
                                            <div className="sidebar-quantity-controls">
                                                <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                                                <span>{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                                                <button className="sidebar-remove-btn" onClick={() => removeFromCart(item.id)}>×</button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="sidebar-cart-summary">
                                <p>Total: <strong>₹{cartTotal.toFixed(0)}</strong></p>
                                <button className="checkout-btn" onClick={confirmPurchase}>
                                    Check Out
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {selectedProduct && (
                <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <h2>{selectedProduct.name}</h2>
                        <p className="long-desc">{selectedProduct.longDesc}</p>
                        <p className="modal-price">Price: ₹{selectedProduct.price.toFixed(0)}</p>
                        <div className="modal-actions">
                            <button onClick={confirmPurchase}>Complete Purchase</button>
                            <button className="close-btn" onClick={() => setSelectedProduct(null)}>Close</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Products;
