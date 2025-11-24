import React from 'react';
import Navbar from './Navbar';

function CartSummary({ cartItems ,handleDeleteItem}) {
    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

    return (
        <>
            <Navbar />
            <div className="container mt-4">

                <div className="card bg-light sticky-top" style={{ top: '20px' }}>
                    <div className="card-header bg-success text-white">
                        <h4>🛒 Cart Items ({cartItems.length})</h4>
                    </div>

                    <div className="card-body">

                        {cartItems.length === 0 ? (
                            <p className="text-muted text-center">Your cart is empty.</p>
                        ) : (
                            cartItems.map((item, index) => (
                                <div
                                    key={index}
                                    className="border rounded p-3 mb-3 d-flex justify-content-between align-items-center shadow-sm"
                                    style={{ background: "#fff" }}
                                >
                                    <div>
                                        <h5 className="mb-1">{item.productName}</h5>
                                        <p className="mb-1 text-muted">
                                            <strong>Size:</strong> {item.size}
                                        </p>

                                        <p className="mb-1 text-muted">
                                            <strong>Price:</strong> ${item.price}
                                        </p>

                                        <p className="mb-1 text-muted">
                                            <strong>Qty:</strong> {item.quantity}
                                        </p>
                                    </div>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleDeleteItem(item.productId)}
                                    >
                                        ❌ Remove
                                    </button>
                                </div>
                            ))
                        )}

                    </div>

                    <div className="card-footer">
                        <button className="btn btn-warning w-100" disabled={cartItems.length === 0}>
                            Proceed to Checkout
                        </button>
                    </div>
                </div>

            </div>
        </>


    );
}

export default CartSummary;