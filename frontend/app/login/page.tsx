
"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingBag, Mail, Lock } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    alert("Login form is ready. API connection is the next step.");
  }

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-7 sm:p-10">

        <Link href="/" className="flex justify-center items-center gap-2 mb-8">
          <ShoppingBag size={30} className="text-orange-600" />
          <span className="text-2xl font-bold text-gray-900">
            Shoes<span className="text-orange-600">Bazar</span>
          </span>
        </Link>

        <h1 className="text-3xl font-bold text-center text-gray-900">
          Welcome Back!
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Login to your ShoesBazar account
        </p>

        <form onSubmit={handleLogin} className="space-y-5">

          <div>
            <label className="block text-sm font-semibold mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 text-gray-400" size={19} />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 rounded-lg py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 text-gray-400" size={19} />
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-lg py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Login
          </button>

        </form>

        <p className="text-center text-gray-600 mt-7">
          Don't have an account?{" "}
          <Link href="/register" className="text-orange-600 font-bold hover:underline">
            Register
          </Link>
        </p>

        <Link href="/" className="block text-center text-sm text-gray-500 mt-5 hover:text-orange-600">
          ← Back to Home
        </Link>

      </div>
    </main>
  );
}
