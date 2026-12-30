
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Product = {
  _id: string;
  name: string;
  brand?: string;
  category?: string;
  price: number;
  images: string[];
  createdAt?: string;
};

export default function ProductFilter({
  products,
}: {
  products: Product[];
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [sort, setSort] = useState("newest");
  const [maxPrice, setMaxPrice] = useState(100000);

  const categories = [
    "All",
    ...Array.from(
      new Set(products.map((p) => p.category).filter(Boolean) as string[])
    ),
  ];

  const brands = [
    "All",
    ...Array.from(
      new Set(products.map((p) => p.brand).filter(Boolean) as string[])
    ),
  ];

  const filteredProducts = useMemo(() => {
    const result = products.filter((product) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(keyword) ||
        (product.brand || "").toLowerCase().includes(keyword);

      const matchesCategory =
        category === "All" || product.category === category;

      const matchesBrand =
        brand === "All" || product.brand === brand;

      const matchesPrice = product.price <= maxPrice;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesBrand &&
        matchesPrice
      );
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "newest") {
      result.sort(
        (a, b) =>
          new Date(b.createdAt || 0).getTime() -
          new Date(a.createdAt || 0).getTime()
      );
    }

    return result;
  }, [products, search, category, brand, sort, maxPrice]);

  function clearFilters() {
    setSearch("");
    setCategory("All");
    setBrand("All");
    setSort("newest");
    setMaxPrice(100000);
  }

  return (
    <div className="w-full">

      {/* TOP TOOLBAR */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">

        <div>
          <p className="text-orange-600 text-[11px] font-bold tracking-[4px] uppercase">
            Find Your Perfect Pair
          </p>

          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mt-3 text-[#171717]">
            OUR COLLECTION
          </h2>

          <p className="text-gray-500 text-sm mt-3">
            Explore footwear made for every step.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">

          {/* SEARCH */}
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              ⌕
            </span>

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full sm:w-64 border border-gray-200 bg-[#f8f8f7] pl-11 pr-4 py-3.5 text-sm outline-none focus:border-orange-500 transition"
            />
          </div>

          {/* SORT */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-gray-200 bg-[#f8f8f7] px-4 py-3.5 text-sm outline-none focus:border-orange-500"
          >
            <option value="newest">Newest First</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>

        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10">

        {/* FILTER SIDEBAR */}
        <aside className="h-fit border border-gray-200 bg-[#fafaf9] p-6">

          <div className="flex justify-between items-center border-b border-gray-200 pb-5">
            <h3 className="font-black text-sm tracking-widest">
              FILTERS
            </h3>

            <button
              onClick={clearFilters}
              className="text-xs text-orange-600 font-bold hover:underline"
            >
              CLEAR ALL
            </button>
          </div>

          {/* CATEGORY */}
          <div className="py-6 border-b border-gray-200">
            <h4 className="font-bold text-xs tracking-widest mb-5">
              CATEGORY
            </h4>

            <div className="space-y-4">
              {categories.map((item) => (
                <label
                  key={item}
                  className="flex items-center gap-3 text-sm text-gray-600 cursor-pointer hover:text-orange-600"
                >
                  <input
                    type="radio"
                    name="category"
                    checked={category === item}
                    onChange={() => setCategory(item)}
                    className="accent-orange-600"
                  />
                  {item}
                </label>
              ))}
            </div>
          </div>

          {/* BRAND */}
          <div className="py-6 border-b border-gray-200">
            <h4 className="font-bold text-xs tracking-widest mb-5">
              BRAND
            </h4>

            <div className="space-y-4">
              {brands.map((item) => (
                <label
                  key={item}
                  className="flex items-center gap-3 text-sm text-gray-600 cursor-pointer hover:text-orange-600"
                >
                  <input
                    type="radio"
                    name="brand"
                    checked={brand === item}
                    onChange={() => setBrand(item)}
                    className="accent-orange-600"
                  />
                  {item}
                </label>
              ))}
            </div>
          </div>

          {/* PRICE */}
          <div className="pt-6">
            <h4 className="font-bold text-xs tracking-widest mb-5">
              MAXIMUM PRICE
            </h4>

            <p className="text-2xl font-black text-[#171717]">
              Rs. {maxPrice.toLocaleString("en-IN")}
            </p>

            <input
              type="range"
              min="0"
              max="100000"
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full mt-5 accent-orange-600 cursor-pointer"
            />

            <div className="flex justify-between text-xs text-gray-400 mt-2">
              <span>Rs. 0</span>
              <span>Rs. 1,00,000</span>
            </div>
          </div>

        </aside>

        {/* PRODUCT SECTION */}
        <section>

          {/* RESULT HEADER */}
          <div className="flex items-center justify-between border-b border-gray-200 pb-5 mb-7">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-bold text-black">
                {filteredProducts.length}
              </span>{" "}
              products
            </p>

            <span className="text-[10px] tracking-[2px] font-bold text-gray-400">
              SHOESBAZAR / SHOP
            </span>
          </div>

          {/* PRODUCT GRID */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-10">

              {filteredProducts.map((product) => (
                <Link
                  href={`/products/${product._id}`}
                  key={product._id}
                  className="group block"
                >

                  {/* IMAGE */}
                  <div className="relative aspect-[4/4.5] bg-[#f1f1ef] overflow-hidden">

                    {product.images?.[0] ? (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                        No Image Available
                      </div>
                    )}

                    <span className="absolute top-4 left-4 bg-white text-[#171717] text-[9px] font-bold tracking-widest px-3 py-2">
                      SHOESBAZAR
                    </span>

                    <div className="absolute bottom-0 left-0 right-0 bg-[#171717] text-white text-center py-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 hidden sm:block">
                      <span className="text-[10px] font-bold tracking-[3px]">
                        VIEW PRODUCT →
                      </span>
                    </div>

                  </div>

                  {/* DETAILS */}
                  <div className="pt-5">

                    <p className="text-[10px] font-bold tracking-[2px] uppercase text-orange-600">
                      {product.brand || "SHOESBAZAR"}
                    </p>

                    <h3 className="text-base font-bold text-[#171717] mt-2 group-hover:text-orange-600 transition-colors">
                      {product.name}
                    </h3>

                    <div className="flex justify-between items-center mt-3">
                      <p className="text-xs text-gray-500">
                        {product.category || "Footwear"}
                      </p>

                      <p className="text-lg font-black text-[#171717]">
                        Rs. {product.price.toLocaleString("en-IN")}
                      </p>
                    </div>

                  </div>

                </Link>
              ))}

            </div>
          ) : (
            <div className="border border-gray-200 bg-[#fafaf9] text-center py-24 px-5">
              <p className="text-4xl mb-5">⌕</p>

              <h3 className="text-xl font-black">
                NO PRODUCTS FOUND
              </h3>

              <p className="text-gray-500 text-sm mt-3">
                Try changing your search or filters.
              </p>

              <button
                onClick={clearFilters}
                className="mt-7 bg-[#171717] text-white px-7 py-3 text-xs font-bold tracking-widest hover:bg-orange-600 transition"
              >
                CLEAR FILTERS
              </button>
            </div>
          )}

        </section>

      </div>
    </div>
  );
}
