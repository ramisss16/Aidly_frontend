import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const LoginPage = () => {

  const navigate = useNavigate();

  // email & password
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // loading & error
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    // ise backend k according change krlo ye just rough hai 
    try {
      const res = await fetch("http://localhost:3000/hospital/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      //  token store
      localStorage.setItem("token", data.token);

      // ye id and pass word k acording navigate hoga 
      // navigate 
      navigate("/loginoption");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-[calc(100vh-64px)] flex justify-center items-start pt-16"
      style={{
        background:
          "linear-gradient(0deg, #C6EBE8 0%, #89C9CA 60.58%, #1A5F48 100%)",
      }}
    >
      <div className="bg-white w-[90%] max-w-[520px] rounded-lg shadow-lg px-10 py-8">

        <h1 className="text-3xl font-semibold mb-1">Login</h1>

        <p className="text-sm text-gray-600 mb-6">
          Enter your credentials to login to your account
        </p>

        {/* error show */}
        {error && (
          <p className="text-red-600 text-sm mb-3">{error}</p>
        )}

        <form onSubmit={handleLogin}>

          <label className="block text-sm font-semibold mb-1">Email</label>

          <input
            type="email"
            className="w-full mb-4 px-4 py-2 rounded-md bg-[#E9E9E9]"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label className="block text-sm font-semibold mb-1">Password</label>

          <input
            type="password"
            className="w-full px-4 py-2 rounded-md bg-[#E9E9E9]"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="flex justify-end mb-5">
            <button
              type="button"
              className="text-sm text-blue-600 hover:underline"
            >
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1967FF] text-white py-3 rounded-md font-semibold text-lg mb-4"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

        </form>

        <p className="text-sm text-gray-700 text-center">
          Don’t have an account?{" "}
          <Link to="/loginoption" className="text-blue-600 hover:underline">
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
};

export default LoginPage;