import React, { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const [shippingAddress, setShippingAddress] = useState("");
  const [paymentMethod] = useState("Cash on Delivery");
  const navigate = useNavigate();

  const handleCheckout = async (e) => {
    e.preventDefault();
    try {
      await API.post("/orders/create", { shippingAddress, paymentMethod });
      alert("Order placed successfully ✅");
      navigate("/");
    } catch (err) {
      alert(err?.response?.data?.message || "Checkout failed");
    }
  };

  return (
    <form
      onSubmit={handleCheckout}
      className="max-w-xl mx-auto bg-white p-6 rounded shadow space-y-4"
    >
      <h2 className="text-xl font-bold">Checkout</h2>

      <textarea
        required
        value={shippingAddress}
        onChange={(e) => setShippingAddress(e.target.value)}
        placeholder="Shipping address"
        className="w-full border p-2 rounded h-24"
      />

      <div>
        <label className="block mb-1">Payment method</label>
        <input
          readOnly
          value={paymentMethod}
          className="border p-2 rounded w-full"
        />
      </div>

      <div className="flex justify-end">
        <button className="w-full py-3 rounded-lg bg-gradient-to-r from-green-400 to-green-600 text-white font-semibold shadow-md hover:from-green-600 hover:to-green-400 active:scale-95 transition-all duration-200"
        >
          Place Order
        </button>
      </div>
    </form>
  );
}
