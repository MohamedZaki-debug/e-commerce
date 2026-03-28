import React, { useState } from "react";

export default function Checkout({ cart, setCart }) {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        address: "",
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setCart([]);
        localStorage.removeItem("cart");
    };

    if (submitted) {
        return (
            <div style={{ padding: "20px" }}>
                <h1>Thank you, {formData.name}!</h1>
                <p>Your order has been received.</p>
            </div>
        );
    }

    return (
        <div style={{ padding: "20px" }}>
            <h1>Checkout</h1>
            {cart.length === 0 && <p>Your cart is empty.</p>}

            {cart.length > 0 && (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "400px" }}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                    <textarea
                        name="address"
                        placeholder="Address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                    />
                    <button type="submit" style={{ padding: "10px", background: "green", color: "#fff" }}>
                        Submit Order
                    </button>
                </form>
            )}
        </div>
    );
}