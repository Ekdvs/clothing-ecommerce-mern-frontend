import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CartItem from "../components/CartItem";
import API from "../api/api";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  //Fetch logged-in user's cart
  const fetchCart = async () => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      navigate("/login"); // redirect if not logged in
      return;
    }

    try {
      const res = await API.get("/cart");
      // Access items correctly from API response
      setCartItems(res.data.data?.items || []);
    } catch (err) {
      console.error("Failed to fetch cart", err);
      setCartItems([]);
    }
  };

  // Load cart on mount
  useEffect(() => {
    fetchCart();
  }, []);

  // Remove an item
  const handleRemove = async (itemId) => {
    try {
      await API.delete(`/cart/remove/${itemId}`);
      setCartItems((prev) => prev.filter((item) => item._id !== itemId));
    } catch (err) {
      console.error("Remove failed", err);
    }
  };

  // Update quantity
  const handleUpdate = async (itemId, quantity) => {
    setCartItems((prev) =>
      prev.map((item) => (item._id === itemId ? { ...item, quantity } : item))
    );
    try {
      await API.put(`/cart/update/${itemId}`, { quantity });
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  const total = cartItems.reduce(
    (sum, it) => sum + (it.product?.price || 0) * it.quantity,
    0
  );

  return (
    <div className="space-y-4 p-4">
      <h2 className="text-xl font-bold">Your Cart</h2>

      {cartItems.length === 0 && (
        <div className="p-4 bg-white rounded shadow">Cart is empty</div>
      )}

      <div className="space-y-3">
        {cartItems.map((item) => (
          <CartItem
            key={item._id}
            item={item}
            onUpdate={(qty) => handleUpdate(item._id, qty)}
            onRemove={() => handleRemove(item._id)}
          />
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between bg-white p-4 rounded shadow">
        <div className="text-lg font-semibold">Total: ${total.toFixed(2)}</div>
        <button
          onClick={() => navigate("/checkout")}
          disabled={cartItems.length === 0}
          className="w-full py-3 rounded-lg bg-gradient-to-r from-green-400 to-green-600 text-white font-semibold shadow-md hover:from-green-600 hover:to-green-400 active:scale-95 transition-all duration-200"
        >
        
          Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
