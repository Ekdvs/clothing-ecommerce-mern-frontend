import React from "react";

const CartItem = ({ item, onUpdate, onRemove }) => {
  const handleQtyChange = (e) => {
    const value = Number(e.target.value);
    if (value > 0) {
      onUpdate(value);
    }
  };

  const price = item.product?.price || item.price;

  return (
    <div className="flex items-center justify-between bg-white p-3 rounded shadow">
      <div>
        <p className="font-semibold">{item.product?.name || item.name}</p>
        <p className="text-sm text-gray-600">
          ${price.toFixed(2)} × {item.quantity} ={" "}
          <span className="font-semibold">
            ${(price * item.quantity).toFixed(2)}
          </span>
        </p>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="number"
          min="1"
          value={item.quantity}
          onChange={handleQtyChange}
          className="w-16 border rounded px-2 py-1 text-center"
        />
        <button
        onClick={onRemove}
        className="w-full py-3 rounded-lg bg-gradient-to-r from-red-400 to-red-600 text-white font-semibold shadow-md hover:from-red-600 hover:to-red-400 active:scale-95 transition-all duration-200"
        >
        ✕
        </button>
      </div>
    </div>
  );
};

export default CartItem;
