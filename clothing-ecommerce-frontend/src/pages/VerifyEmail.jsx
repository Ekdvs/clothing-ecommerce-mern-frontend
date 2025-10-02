import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import API from "../api/api";

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(null);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const code = searchParams.get("code");
    if (!code) {
      setStatus("error");
      setMessage("Verification link is missing!");
      setLoading(false);
      return;
    }

    const verify = async () => {
      try {
        // ✅ send code as URL param (backend expects this)
        const { data } = await API.post(`/users/verify-email/${code}`);

        if (data.success) {
          setStatus("success");
          setMessage(data.message || "✅ Email verified successfully!");
          setTimeout(() => navigate("/login"), 2000);
        } else {
          setStatus("error");
          setMessage(data.message || "❌ Invalid or expired verification link.");
        }
      } catch (err) {
        setStatus("error");
        setMessage(err.response?.data?.message || "Something went wrong!");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    verify();
  }, [searchParams, navigate]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-md text-center">
        {status === "success" ? (
          <p className="text-green-600 font-bold text-lg">
            {message} Redirecting to login...
          </p>
        ) : (
          <div>
            <p className="text-red-600 font-bold text-lg mb-4">{message}</p>
            <button
              onClick={() => navigate("/register")}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-400 to-blue-600 text-white font-semibold shadow-md hover:from-blue-600 hover:to-blue-800 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
            >
              Resend Verification Email
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;
