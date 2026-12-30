
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  UserRound,
  ArrowRight,
  LogOut,
  LayoutDashboard,
  ChevronDown,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface User {
  id?: string;
  _id?: string;
  name: string;
  email: string;
  role: "admin" | "customer";
}

const navigation = [
  { name: "Home", href: "/" },
  { name: "Shop All", href: "/products" },
  { name: "Men", href: "/products?category=Men" },
  { name: "Women", href: "/products?category=Women" },
  { name: "Collections", href: "/products" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [accountOpen, setAccountOpen] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);

  const pathname = usePathname();
  const router = useRouter();
  const { cartCount } = useCart();

  // CHECK LOGGED-IN USER
  useEffect(() => {
    let active = true;

    async function checkUser() {
      try {
        const response = await fetch(`${API_URL}/api/users/me`, {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        if (!response.ok) {
          if (active) setUser(null);
          return;
        }

        const data = await response.json();

        if (active) {
          setUser(data.user || null);
        }
      } catch (error) {
        console.error("User Authentication Error:", error);

        if (active) setUser(null);
      } finally {
        if (active) setAuthLoading(false);
      }
    }

    checkUser();

    return () => {
      active = false;
    };
  }, [pathname]);

  // SEARCH
  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (search.trim()) {
      router.push(
        `/products?search=${encodeURIComponent(search.trim())}`
      );

      setSearchOpen(false);
      setMenuOpen(false);
    }
  }

  // LOGOUT
  async function handleLogout() {
    if (logoutLoading) return;

    try {
      setLogoutLoading(true);

      const response = await fetch(`${API_URL}/api/users/logout`, {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      setUser(null);
      setAccountOpen(false);
      setMenuOpen(false);

      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Logout Error:", error);
      alert("Unable to logout. Please try again.");
    } finally {
      setLogoutLoading(false);
    }
  }

  function closeMenus() {
    setMenuOpen(false);
    setSearchOpen(false);
    setAccountOpen(false);
  }

  function isActive(href: string) {
    const currentCategory = new URLSearchParams(
      typeof window !== "undefined" ? window.location.search : ""
    ).get("category");

    if (href === "/") return pathname === "/";

    if (href === "/products") {
      return pathname === "/products" && !currentCategory;
    }

    if (href.includes("category=Men")) {
      return pathname === "/products" && currentCategory === "Men";
    }

    if (href.includes("category=Women")) {
      return pathname === "/products" && currentCategory === "Women";
    }

    return false;
  }

  return (
    <header className="sticky top-0 z-50 bg-white">

      {/* Announcement */}
      <div className="bg-[#202020] text-white text-center py-2 px-4">
        <p className="text-[10px] sm:text-xs font-medium tracking-[1.5px]">
          WELCOME TO SHOESBAZAR
        </p>
      </div>

      {/* Main Navigation */}
      <nav className="relative border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-[70px] flex items-center justify-between">

          {/* Mobile Menu */}
          <button
            onClick={() => {
              setMenuOpen(!menuOpen);
              setSearchOpen(false);
              setAccountOpen(false);
            }}
            className="md:hidden p-2 rounded hover:bg-gray-100"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Logo */}
          <Link
            href="/"
            onClick={closeMenus}
            className="flex flex-col leading-none shrink-0"
          >
            <span className="text-[23px] sm:text-[26px] font-bold tracking-tight">
              SHOES<span className="text-orange-600">BAZAR</span>
            </span>

            <span className="text-[8px] tracking-[3px] text-gray-500 mt-1 text-center">
              STEP INTO STYLE
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 lg:gap-9">
            {navigation.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative py-2 text-[12px] font-medium transition-colors
                    ${
                      active
                        ? "text-orange-600"
                        : "text-gray-700 hover:text-orange-600"
                    }
                    after:absolute after:left-0 after:bottom-0 after:h-[2px]
                    after:bg-orange-600 after:transition-all
                    ${active ? "after:w-full" : "after:w-0 hover:after:w-full"}
                  `}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-1 sm:gap-3">

            {/* Search */}
            <button
              onClick={() => {
                setSearchOpen(!searchOpen);
                setMenuOpen(false);
                setAccountOpen(false);
              }}
              className="p-2 rounded hover:bg-gray-100 transition"
              aria-label="Toggle search"
            >
              {searchOpen ? <X size={20} /> : <Search size={20} />}
            </button>

            {/* Account */}
            <div className="relative">
              {authLoading ? (
                <div className="p-2">
                  <UserRound size={20} className="text-gray-400" />
                </div>
              ) : user ? (
                <button
                  onClick={() => {
                    setAccountOpen(!accountOpen);
                    setSearchOpen(false);
                    setMenuOpen(false);
                  }}
                  className="flex items-center gap-2 p-2 rounded hover:bg-gray-100 transition"
                >
                  <UserRound size={20} />

                  <span className="hidden lg:block max-w-[100px] truncate text-xs font-semibold">
                    {user.name}
                  </span>

                  <ChevronDown size={14} className="hidden lg:block" />
                </button>
              ) : (
                <Link
                  href="/login"
                  className="flex items-center gap-2 p-2 rounded hover:bg-gray-100 hover:text-orange-600 transition"
                  aria-label="Login"
                >
                  <UserRound size={20} />
                  <span className="hidden lg:block text-xs font-semibold">
                    Login
                  </span>
                </Link>
              )}

              {/* Account Dropdown */}
              {accountOpen && user && (
                <div className="absolute right-0 top-full mt-3 w-64 bg-white border border-gray-200 shadow-xl rounded-lg overflow-hidden">

                  <div className="px-4 py-4 border-b border-gray-100">
                    <p className="text-sm font-bold text-gray-900">
                      {user.name}
                    </p>

                    <p className="text-xs text-gray-500 mt-1 break-all">
                      {user.email}
                    </p>

                    <span className="inline-block mt-3 text-[10px] font-bold uppercase tracking-wider bg-orange-50 text-orange-600 px-2 py-1 rounded">
                      {user.role}
                    </span>
                  </div>

                  {user.role === "admin" ? (
                    <Link
                      href="/admin/products"
                      onClick={closeMenus}
                      className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50 hover:text-orange-600"
                    >
                      <LayoutDashboard size={17} />
                      Admin Dashboard
                    </Link>
                  ) : (
                    <Link
                      href="/account"
                      onClick={closeMenus}
                      className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50 hover:text-orange-600"
                    >
                      <UserRound size={17} />
                      My Account
                    </Link>
                  )}

                  <button
                    onClick={handleLogout}
                    disabled={logoutLoading}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 border-t border-gray-100 disabled:opacity-50"
                  >
                    <LogOut size={17} />
                    {logoutLoading ? "Logging out..." : "Logout"}
                  </button>
                </div>
              )}
            </div>

            {/* Cart */}
            <Link
              href="/cart"
              className="relative p-2 rounded hover:bg-gray-100 hover:text-orange-600 transition"
              aria-label={`Shopping cart with ${cartCount} items`}
            >
              <ShoppingBag size={21} />

              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 bg-orange-600 text-white rounded-full text-[10px] flex items-center justify-center font-semibold">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

          </div>
        </div>
      </nav>

      {/* Search Panel */}
      <div
        className={`absolute left-0 right-0 top-full bg-white border-b border-gray-200 shadow-sm overflow-hidden transition-all duration-300 ${
          searchOpen
            ? "max-h-28 opacity-100 visible"
            : "max-h-0 opacity-0 invisible"
        }`}
      >
        <form
          onSubmit={handleSearch}
          className="max-w-2xl mx-auto px-5 py-5 flex items-center gap-3"
        >
          <Search size={19} className="text-gray-400 shrink-0" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search shoes..."
            className="flex-1 min-w-0 py-2 text-sm outline-none"
          />

          <button
            type="submit"
            className="bg-[#202020] text-white px-5 py-2.5 text-xs font-semibold hover:bg-orange-600 transition"
          >
            Search
          </button>
        </form>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute left-0 right-0 top-full bg-white border-b border-gray-200 shadow-lg overflow-hidden transition-all duration-300 ${
          menuOpen
            ? "max-h-[480px] opacity-100 visible"
            : "max-h-0 opacity-0 invisible"
        }`}
      >
        <div className="px-5 py-3">

          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={closeMenus}
              className={`flex items-center justify-between py-3.5 border-b border-gray-100 text-sm font-medium ${
                isActive(item.href)
                  ? "text-orange-600"
                  : "text-gray-700 hover:text-orange-600"
              }`}
            >
              {item.name}
              <ArrowRight size={16} />
            </Link>
          ))}

          {!authLoading && (
            user ? (
              <div className="py-4">
                <p className="text-sm font-bold">{user.name}</p>
                <p className="text-xs text-gray-500 mt-1">{user.email}</p>

                {user.role === "admin" && (
                  <Link
                    href="/admin/products"
                    onClick={closeMenus}
                    className="flex items-center gap-2 mt-4 text-sm text-orange-600"
                  >
                    <LayoutDashboard size={17} />
                    Admin Dashboard
                  </Link>
                )}

                {user.role === "customer" && (
                  <Link
                    href="/account"
                    onClick={closeMenus}
                    className="flex items-center gap-2 mt-4 text-sm text-orange-600"
                  >
                    <UserRound size={17} />
                    My Account
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  disabled={logoutLoading}
                  className="flex items-center gap-2 mt-4 text-sm text-red-600"
                >
                  <LogOut size={17} />
                  {logoutLoading ? "Logging out..." : "Logout"}
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={closeMenus}
                className="flex items-center gap-3 py-4 text-sm font-medium text-gray-700 hover:text-orange-600"
              >
                <UserRound size={18} />
                Login / Register
              </Link>
            )
          )}

        </div>
      </div>

    </header>
  );
}
