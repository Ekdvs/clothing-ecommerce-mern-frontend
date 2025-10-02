import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  

  const handleLogin = async (e) => {
  e.preventDefault();
  setErrorMsg("");

  try {
    const res = await API.post("/users/login", { email, password });
    const token = res.data?.data?.accessToken || res.data?.accessToken;

    if (token) {
      localStorage.setItem("accessToken", token);
      alert("✅ Logged in successfully");
      navigate("/cart"); // Optional: go to cart after login
    } else {
      setErrorMsg("Login failed — no token received");
    }
  } catch (err) {
    const backendMsg = err?.response?.data?.message;
    setErrorMsg(backendMsg || "❌ Login failed. Please try again.");
  }
};


  return (
    <form
      onSubmit={handleLogin}
      className="max-w-md mx-auto bg-white p-6 rounded shadow space-y-4 mt-10"
    >
      <h2 className="text-xl font-bold">Login</h2>

      {errorMsg && (
        <div className="bg-red-100 text-red-600 p-2 rounded text-sm">
          {errorMsg}
        </div>
      )}

      <input
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        className="w-full border p-2 rounded"
      />

      <input
        required
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        className="w-full border p-2 rounded"
      />

      <div className="flex justify-end">
        <button className="w-full py-3 rounded-lg bg-gradient-to-r from-green-400 to-green-600 text-white font-semibold shadow-md hover:from-green-600 hover:to-green-400 active:scale-95 transition-all duration-200"
        >
          Login
        </button>
      </div>
    </form>
  );
}
