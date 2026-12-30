
import Link from "next/link";
import { getProducts } from "@/lib/products";
import {
  ArrowRight,
  ArrowUpRight,
  Truck,
  ShieldCheck,
  Headphones,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await getProducts();
  const featuredProducts = products.slice(0, 4);

  return (
    <main className="bg-white text-[#202020]">

      {/* HERO */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-5">
        <div className="grid md:grid-cols-2 bg-[#f5f4f1] overflow-hidden">

          <div className="flex flex-col justify-center px-7 sm:px-12 lg:px-16 py-14 lg:py-20">
            <p className="text-xs font-semibold tracking-[3px] text-orange-600">
              WELCOME TO SHOESBAZAR
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] leading-tight font-bold mt-5">
              FIND YOUR
              <br />
              PERFECT
              <br />
              <span className="text-orange-600">FOOTWEAR.</span>
            </h1>

            <p className="text-sm sm:text-base text-gray-600 leading-7 mt-5 max-w-md">
              Discover shoes that match your everyday style.
              Explore our collection and find your next favourite pair.
            </p>

            <div className="mt-7">
              <Link
                href="/products"
                className="inline-flex items-center gap-4 bg-[#202020] text-white px-6 py-3.5 text-sm font-medium hover:bg-orange-600 transition"
              >
                Explore Collection
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <p className="text-xs text-gray-400 mt-12 tracking-wider">
              STYLE • COMFORT • EVERYDAY
            </p>
          </div>

          <div className="relative min-h-[350px] md:min-h-[520px]">
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1400"
              alt="Featured red sneaker"
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute bottom-5 right-5 bg-white p-5 sm:p-6 shadow-sm">
              <p className="text-xs text-gray-500 tracking-wider">
                FIND YOUR STYLE
              </p>
              <h2 className="text-lg font-semibold mt-2">
                Every Step Matters.
              </h2>
              <Link
                href="/products"
                className="text-sm font-medium mt-3 inline-flex items-center gap-2 hover:text-orange-600"
              >
                Shop Now <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8 grid sm:grid-cols-3 gap-7">

          <div className="flex items-center gap-4">
            <Truck size={23} strokeWidth={1.5} />
            <div>
              <h3 className="text-sm font-semibold">Delivery Service</h3>
              <p className="text-xs text-gray-500 mt-1">
                Delivery details at checkout
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <ShieldCheck size={23} strokeWidth={1.5} />
            <div>
              <h3 className="text-sm font-semibold">Quality Footwear</h3>
              <p className="text-xs text-gray-500 mt-1">
                Explore our shoe collection
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Headphones size={23} strokeWidth={1.5} />
            <div>
              <h3 className="text-sm font-semibold">Customer Support</h3>
              <p className="text-xs text-gray-500 mt-1">
                Help with your shopping
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-6 py-16 sm:py-20">

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-9">
          <div>
            <p className="text-xs font-semibold tracking-[2px] text-orange-600">
              OUR COLLECTION
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold mt-3">
              Featured Products
            </h2>
            <p className="text-sm text-gray-500 mt-2">
              Discover popular styles from our collection.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold hover:text-orange-600 transition"
          >
            View All Products
            <ArrowRight size={16} />
          </Link>
        </div>

        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {featuredProducts.map((product) => (
              <Link
                key={product._id}
                href={`/products/${product._id}`}
                className="group"
              >
                <div className="relative aspect-[4/4.5] bg-[#f5f5f3] overflow-hidden">
                  {product.images?.[0] ? (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-sm text-gray-400">
                      No Image Available
                    </div>
                  )}

                  <div className="absolute bottom-3 right-3 bg-white w-9 h-9 flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition">
                    <ArrowUpRight size={17} />
                  </div>
                </div>

                <div className="pt-4">
                  <p className="text-xs text-orange-600 font-semibold uppercase tracking-wider">
                    {product.brand || "ShoesBazar"}
                  </p>

                  <h3 className="text-sm font-semibold mt-2 group-hover:text-orange-600 transition">
                    {product.name}
                  </h3>

                  <div className="flex items-center justify-between mt-3 gap-2">
                    <p className="text-xs text-gray-500">
                      {product.category || "Footwear"}
                    </p>
                    <p className="text-sm font-semibold">
                      Rs. {product.price.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
              </Link>
            ))}

          </div>
        ) : (
          <div className="bg-[#f6f6f4] py-16 text-center">
            <h3 className="text-lg font-semibold">
              Products Coming Soon
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Products added by admin will appear here.
            </p>
          </div>
        )}

      </section>

      {/* BOTTOM BANNER */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-[#202020] text-white px-7 sm:px-12 py-12 sm:py-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-7">

          <div>
            <p className="text-xs text-orange-500 font-semibold tracking-[2px]">
              SHOESBAZAR COLLECTION
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold mt-4">
              Find Your Next Favourite Pair.
            </h2>

            <p className="text-sm text-gray-400 mt-3">
              Explore styles for your everyday journey.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-3 bg-white text-black px-6 py-3.5 text-sm font-semibold hover:bg-orange-600 hover:text-white transition"
          >
            Shop Collection
            <ArrowUpRight size={17} />
          </Link>

        </div>
      </section>

    </main>
  );
}
