
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  UserRound,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/users/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed.");
      }

      router.push("/login?registered=true");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-[calc(100vh-70px)] bg-[#f7f7f5] flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-[1000px] grid md:grid-cols-2 bg-white shadow-xl overflow-hidden rounded-2xl">

        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-between bg-[#171717] text-white p-12 relative overflow-hidden">

          <div className="absolute w-72 h-72 bg-orange-600/20 rounded-full blur-3xl -top-20 -right-20" />

          <div className="relative z-10">
            <Link href="/" className="text-2xl font-bold tracking-tight">
              SHOES<span className="text-orange-500">BAZAR.</span>
            </Link>

            <p className="text-orange-500 text-xs tracking-[3px] font-semibold mt-20">
              JOIN OUR COMMUNITY
            </p>

            <h2 className="text-4xl font-bold leading-tight mt-5">
              FIND YOUR
              <br />
              PERFECT
              <br />
              <span className="text-orange-500">PAIR.</span>
            </h2>

            <p className="text-gray-400 text-sm leading-7 mt-6 max-w-sm">
              Create your ShoesBazar account and explore footwear
              that matches your everyday style.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-3 text-gray-400 text-xs">
            <ShieldCheck size={19} className="text-orange-500" />
            Start your shopping journey
          </div>
        </div>

        {/* Right Section */}
        <div className="p-7 sm:p-10 md:p-12 flex flex-col justify-center">

          <Link
            href="/"
            className="md:hidden text-center text-2xl font-bold mb-8"
          >
            SHOES<span className="text-orange-600">BAZAR.</span>
          </Link>

          <div className="mb-7">
            <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center mb-5">
              <ShoppingBag size={23} />
            </div>

            <p className="text-orange-600 text-xs font-bold tracking-[2px]">
              CREATE ACCOUNT
            </p>

            <h1 className="text-3xl font-bold text-[#202020] mt-2">
              Join ShoesBazar
            </h1>

            <p className="text-gray-500 text-sm mt-2">
              Enter your details to create your account.
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">

            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Full Name
              </label>

              <div className="flex items-center border border-gray-200 rounded-lg px-3 focus-within:border-orange-500 transition">
                <UserRound size={18} className="text-gray-400" />

                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-3 text-sm outline-none"
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Email Address
              </label>

              <div className="flex items-center border border-gray-200 rounded-lg px-3 focus-within:border-orange-500 transition">
                <Mail size={18} className="text-gray-400" />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-3 text-sm outline-none"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Password
              </label>

              <div className="flex items-center border border-gray-200 rounded-lg px-3 focus-within:border-orange-500 transition">
                <Lock size={18} className="text-gray-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Minimum 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-3 text-sm outline-none"
                  autoComplete="new-password"
                  minLength={6}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-orange-600 transition"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Confirm Password
              </label>

              <div className="flex items-center border border-gray-200 rounded-lg px-3 focus-within:border-orange-500 transition">
                <Lock size={18} className="text-gray-400" />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Enter password again"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-3 py-3 text-sm outline-none"
                  autoComplete="new-password"
                  minLength={6}
                  required
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="text-gray-400 hover:text-orange-600 transition"
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="bg-red-50 border border-red-100 text-red-600 text-sm px-4 py-3 rounded-lg"
              >
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Creating Account..." : "Create Account"}

              {!loading && <ArrowRight size={18} />}
            </button>

          </form>

          <div className="relative my-7">
            <div className="border-t border-gray-200" />

            <span className="absolute left-1/2 -translate-x-1/2 -top-2.5 bg-white px-3 text-xs text-gray-400 whitespace-nowrap">
              ALREADY A MEMBER?
            </span>
          </div>

          <p className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-orange-600 font-bold hover:text-orange-700"
            >
              Login
            </Link>
          </p>

          <p className="text-center text-xs text-gray-400 mt-7">
            © {new Date().getFullYear()} ShoesBazar. All rights reserved.
          </p>

        </div>
      </div>
    </main>
  );
}
