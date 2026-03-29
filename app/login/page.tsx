"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function Login() {
  const router = useRouter();

  const [isSignup, setIsSignup] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (field: string, value: string) => {
    setForm({ ...form, [field]: value });
  };

  // ✅ Check if already logged in
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      router.push("/home");
    }
  }, []);

  const handleSubmit = () => {
    setError("");

    // ✅ Validation
    if (!form.email || !form.password) {
      setError("Email and Password are required");
      return;
    }

    if (isSignup && !form.name) {
      setError("Name is required for signup");
      return;
    }

    if (form.password.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }

    // ✅ Get existing users
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (isSignup) {
      // 🚀 SIGNUP LOGIC

      const userExists = users.find((u: any) => u.email === form.email);

      if (userExists) {
        setError("User already exists");
        return;
      }

      users.push(form);
      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem("user", JSON.stringify(form));

      router.push("/home");

    } else {
      // 🔐 LOGIN LOGIC

      const validUser = users.find(
        (u: any) =>
          u.email === form.email && u.password === form.password
      );

      if (!validUser) {
        setError("Invalid email or password");
        return;
      }

      localStorage.setItem("user", JSON.stringify(validUser));
      router.push("/home");
    }
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-md w-80 text-center">

        {/* Logo */}
        <div className="flex justify-center mb-4">
          <Image src="/logo.png" alt="PropSure" width={70} height={70} />
        </div>

        <h1 className="text-xl font-bold text-blue-600 mb-2">
          {isSignup ? "Create Account" : "Welcome Back"}
        </h1>

        <p className="text-sm text-gray-500 mb-4">
          {isSignup
            ? "Sign up to start checking properties"
            : "Login to continue"}
        </p>

        {/* Name */}
        {isSignup && (
          <input
            type="text"
            placeholder="Full Name"
            className="w-full border p-3 mb-3 rounded-lg"
            onChange={(e) => handleChange("name", e.target.value)}
          />
        )}

        {/* Email */}
        <input
          type="text"
          placeholder="Email"
          className="w-full border p-3 mb-3 rounded-lg"
          onChange={(e) => handleChange("email", e.target.value)}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 mb-2 rounded-lg"
          onChange={(e) => handleChange("password", e.target.value)}
        />

        {/* Error */}
        {error && (
          <p className="text-red-500 text-sm mb-2">{error}</p>
        )}

        {/* Button */}
        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 text-white py-3 rounded-lg mt-2"
        >
          {isSignup ? "Sign Up" : "Login"}
        </button>

        {/* Toggle */}
        <p
          onClick={() => setIsSignup(!isSignup)}
          className="mt-4 text-sm text-blue-600 cursor-pointer"
        >
          {isSignup
            ? "Already have an account? Login"
            : "Don't have an account? Sign Up"}
        </p>

      </div>

    </div>
  );
}