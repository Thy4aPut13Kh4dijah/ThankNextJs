"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const res = await fetch("/api/user/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (res.ok) {
      alert("Login berhasil");
      router.push("/dashboard");
    } else {
      alert("Email / password salah");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white text-black">
      {/* Card */}
      <div className="w-full max-w-sm p-8 rounded-2xl shadow-xl">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold">Login</h1>
          <p className="text-sm text-gray-500 mt-1">
            Masuk ke akun kamu
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input
              type="email"
              className="w-full mt-1 px-3 py-2 rounded-lg bg-gray-100 focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Password</label>
            <input
              type="password"
              className="w-full mt-1 px-3 py-2 rounded-lg bg-gray-100 focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-black text-white font-medium hover:bg-gray-800 transition"
          >
            Login
          </button>
        </form>

        {/* Register */}
        <p className="text-center mt-6 text-sm text-gray-500">
          Belum punya akun?{" "}
          <span
            className="text-black font-medium cursor-pointer hover:underline"
            onClick={() => router.push("/register")}
          >
            Daftar
          </span>
        </p>
      </div>
    </div>
  );
}