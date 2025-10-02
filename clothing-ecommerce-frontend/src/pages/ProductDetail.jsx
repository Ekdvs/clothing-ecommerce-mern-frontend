import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/api";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await API.get(`/products/${id}`);
        const data = res.data.data;
        setProduct(data);
        if (data.sizes?.length > 0) setSelectedSize(data.sizes[0]);
      } catch (err) {
        console.error("Failed to fetch product", err);
      }
    };
    fetchProduct();
  }, [id]);

  const addToCart = async () => {
  const token = localStorage.getItem("accessToken");
  if (!token) {
    alert("Please log in first.");
    return;
  }

  try {
    await API.post("/cart/add", {
      productId: product._id,
      quantity,
      size: selectedSize,
    });
    alert("✅ Added to cart");
  } catch (err) {
    console.error("Cart add failed:", err);
    alert(err?.response?.data?.message || "Failed to add to cart");
  }
};


  if (!product) return <div className="p-4">Loading...</div>;

  const img = Array.isArray(product.imageUrl) ? product.imageUrl[0] : product.imageUrl;

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <img src={img} alt={product.name} className="w-full h-96 object-cover rounded" />
        <div>
          <h2 className="text-2xl font-bold">{product.name}</h2>
          <p className="mt-2 text-gray-600">{product.description}</p>
          <div className="mt-4 text-xl font-semibold">${product.price}</div>

          {product.sizes?.length > 0 && (
            <div className="mt-4">
              <label className="text-sm block mb-1">Size</label>
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="border p-2 rounded"
              >
                {product.sizes.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          )}

          <div className="mt-4 flex items-center gap-3">
            <input
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-20 border p-2 rounded"
            />
            <button
              onClick={addToCart}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-green-400 to-green-600 text-white font-semibold shadow-md hover:from-green-600 hover:to-green-400 active:scale-95 transition-all duration-200"
        >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
