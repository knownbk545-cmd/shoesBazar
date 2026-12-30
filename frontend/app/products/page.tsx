
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingBag,
  SlidersHorizontal,
  X,
  ChevronDown,
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "Nike Air Max",
    brand: "Nike",
    category: "Running",
    price: 12000,
    image: "👟",
    color: "bg-orange-50",
  },
  {
    id: 2,
    name: "Adidas Ultraboost",
    brand: "Adidas",
    category: "Sports",
    price: 10500,
    image: "👟",
    color: "bg-blue-50",
  },
  {
    id: 3,
    name: "Puma Sneakers",
    brand: "Puma",
    category: "Casual",
    price: 8500,
    image: "👟",
    color: "bg-green-50",
  },
  {
    id: 4,
    name: "New Balance 574",
    brand: "New Balance",
    category: "Casual",
    price: 11000,
    image: "👟",
    color: "bg-purple-50",
  },
  {
    id: 5,
    name: "Nike Revolution",
    brand: "Nike",
    category: "Running",
    price: 7500,
    image: "👟",
    color: "bg-yellow-50",
  },
  {
    id: 6,
    name: "Adidas Forum",
    brand: "Adidas",
    category: "Casual",
    price: 9500,
    image: "👟",
    color: "bg-pink-50",
  },
  {
    id: 7,
    name: "Puma Running",
    brand: "Puma",
    category: "Running",
    price: 8000,
    image: "👟",
    color: "bg-cyan-50",
  },
  {
    id: 8,
    name: "New Balance 327",
    brand: "New Balance",
    category: "Sports",
    price: 12500,
    image: "👟",
    color: "bg-indigo-50",
  },
];

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [maxPrice, setMaxPrice] = useState(20000);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      return (
        product.name.toLowerCase().includes(search.toLowerCase()) &&
        (brand === "All" || product.brand === brand) &&
        (category === "All" || product.category === category) &&
        product.price <= maxPrice
      );
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [search, brand, category, sort, maxPrice]);

  const resetFilters = () => {
    setSearch("");
    setBrand("All");
    setCategory("All");
    setSort("default");
    setMaxPrice(20000);
  };

  return (
    <main className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <nav className="sticky top-0 z-40 border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="text-2xl font-black">
            Shoes<span className="text-orange-500">Bazar.</span>
          </Link>

          <div className="hidden gap-8 text-sm font-semibold md:flex">
            <Link href="/">Home</Link>
            <Link href="/products" className="text-orange-500">
              Products
            </Link>
            <Link href="/cart">Cart</Link>
          </div>

          <Link
            href="/cart"
            className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-sm font-bold text-white"
          >
            <ShoppingBag size={17} />
            Cart
          </Link>
        </div>
      </nav>

      {/* Page Heading */}
      <section className="bg-gray-950 px-5 py-12 text-center text-white">
        <p className="text-sm font-bold uppercase tracking-widest text-orange-400">
          Discover Your Style
        </p>

        <h1 className="mt-3 text-3xl font-black sm:text-5xl">
          Our Shoe Collection
        </h1>

        <p className="mt-4 text-sm text-gray-400">
          Find the perfect shoes for every occasion.
        </p>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">

        {/* Search and Filter Button */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div className="relative w-full sm:max-w-md">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={19}
            />

            <input
              type="text"
              placeholder="Search shoes or brands..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border bg-white py-3 pl-12 pr-4 outline-none focus:border-orange-500"
            />
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center justify-center gap-2 rounded-xl border bg-white px-5 py-3 font-semibold md:hidden"
          >
            <SlidersHorizontal size={18} />
            Filters
          </button>

          <div className="hidden items-center gap-2 md:flex">
            <span className="text-sm text-gray-500">Sort by:</span>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-lg border bg-white px-4 py-3 text-sm outline-none"
            >
              <option value="default">Default</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-[240px_1fr]">

          {/* Filters */}
          <aside
            className={`h-fit rounded-2xl border bg-white p-5 ${
              showFilters ? "block" : "hidden"
            } md:block`}
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-bold">Filters</h2>

              <button onClick={resetFilters} className="text-sm text-orange-500">
                Clear all
              </button>
            </div>

            <div className="mb-7">
              <h3 className="mb-3 font-bold">Brand</h3>

              {["All", "Nike", "Adidas", "Puma", "New Balance"].map((item) => (
                <label key={item} className="mb-3 flex cursor-pointer gap-3 text-sm">
                  <input
                    type="radio"
                    name="brand"
                    checked={brand === item}
                    onChange={() => setBrand(item)}
                    className="accent-orange-500"
                  />
                  {item}
                </label>
              ))}
            </div>

            <div className="mb-7 border-t pt-5">
              <h3 className="mb-3 font-bold">Category</h3>

              {["All", "Running", "Sports", "Casual"].map((item) => (
                <label key={item} className="mb-3 flex cursor-pointer gap-3 text-sm">
                  <input
                    type="radio"
                    name="category"
                    checked={category === item}
                    onChange={() => setCategory(item)}
                    className="accent-orange-500"
                  />
                  {item}
                </label>
              ))}
            </div>

            <div className="border-t pt-5">
              <h3 className="mb-3 font-bold">Maximum Price</h3>

              <input
                type="range"
                min="5000"
                max="20000"
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-orange-500"
              />

              <p className="mt-2 text-sm font-semibold text-orange-500">
                Up to Rs. {maxPrice.toLocaleString("en-IN")}
              </p>
            </div>
          </aside>

          {/* Product Grid */}
          <section>
            <div className="mb-5 flex items-center justify-between gap-3">
              <p className="text-sm text-gray-500">
                Showing <strong>{filteredProducts.length}</strong> products
              </p>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-lg border bg-white px-3 py-2 text-sm md:hidden"
              >
                <option value="default">Default</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="name">Name</option>
              </select>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="group overflow-hidden rounded-2xl border bg-white transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className={`flex h-52 items-center justify-center ${product.color}`}>
                    <span className="text-7xl transition group-hover:scale-110">
                      {product.image}
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="text-xs text-gray-400">{product.brand}</p>

                    <h3 className="mt-2 text-lg font-bold">
                      {product.name}
                    </h3>

                    <p className="mt-2 text-xs text-gray-500">
                      {product.category}
                    </p>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-black text-orange-500">
                        Rs. {product.price.toLocaleString("en-IN")}
                      </span>

                      <Link
                        href={`/products/${product.id}`}
                        className="rounded-lg bg-gray-950 px-4 py-2 text-xs font-bold text-white hover:bg-orange-500"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </article>
              ))}

            </div>

            {filteredProducts.length === 0 && (
              <div className="rounded-2xl bg-white py-16 text-center">
                <h3 className="text-xl font-bold">No products found</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Try changing your filters.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-5 rounded-lg bg-orange-500 px-5 py-2 text-white"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </section>

        </div>
      </div>

      {/* Footer */}
      <footer className="mt-10 bg-gray-950 px-5 py-10 text-center text-white">
        <h2 className="text-2xl font-black">
          Shoes<span className="text-orange-500">Bazar.</span>
        </h2>
        <p className="mt-3 text-sm text-gray-400">
          Your perfect shoes, your perfect style.
        </p>
        <p className="mt-6 text-xs text-gray-500">
          © 2026 ShoesBazar. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
