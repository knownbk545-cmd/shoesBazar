
"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <main className="min-h-[70vh] bg-[#fafafa] flex items-center justify-center px-5">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 mx-auto bg-white border rounded-full flex items-center justify-center">
            <ShoppingBag size={26} className="text-gray-500" />
          </div>

          <h1 className="text-xl font-semibold mt-5">
            Your cart is empty
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Looks like you haven't added any shoes yet.
          </p>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 mt-6 bg-black text-white px-6 py-3 text-sm font-medium hover:bg-orange-600 transition"
          >
            Explore Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fafafa] py-10 sm:py-14">
      <div className="max-w-6xl mx-auto px-5">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-widest text-orange-600 uppercase">
              ShoesBazar
            </p>

            <h1 className="text-2xl sm:text-3xl font-semibold mt-2">
              Shopping Cart
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              Review your selected products.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-orange-600 transition"
          >
            <ArrowLeft size={16} />
            Continue Shopping
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">

          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-base font-semibold">
                Cart Items
              </h2>

              <span className="text-sm text-gray-500">
                {totalItems} items
              </span>
            </div>

            {cart.map((item) => (
              <div
                key={`${item._id}-${item.size}`}
                className="bg-white border border-gray-200 p-4 sm:p-5 rounded-md flex gap-4"
              >
                {/* Product Image */}
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 bg-gray-100 shrink-0 rounded-sm overflow-hidden">
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="112px"
                      unoptimized
                      className="object-cover"
                    />
                  )}
                </div>

                {/* Product Information */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between gap-3">
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold">
                        {item.name}
                      </h3>

                      <p className="text-xs text-gray-500 mt-1">
                        Size: {item.size}
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        removeFromCart(item._id, item.size)
                      }
                      aria-label={`Remove ${item.name}`}
                      className="text-gray-400 hover:text-red-500 transition h-fit"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>

                  <p className="text-sm font-semibold mt-3">
                    Rs. {item.price.toLocaleString("en-IN")}
                  </p>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-0 mt-3 w-fit border border-gray-200 rounded-sm overflow-hidden">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item._id,
                          item.size,
                          item.quantity - 1
                        )
                      }
                      disabled={item.quantity <= 1}
                      aria-label="Decrease quantity"
                      className="w-9 h-8 flex items-center justify-center hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition"
                    >
                      <Minus size={14} />
                    </button>

                    <span className="w-9 h-8 flex items-center justify-center text-sm font-medium border-x border-gray-200">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item._id,
                          item.size,
                          item.quantity + 1
                        )
                      }
                      aria-label="Increase quantity"
                      className="w-9 h-8 flex items-center justify-center hover:bg-gray-100 transition"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <aside className="bg-white border border-gray-200 rounded-md p-5 sm:p-6 h-fit">
            <h2 className="text-base font-semibold border-b pb-4">
              Order Summary
            </h2>

            <div className="flex justify-between text-sm text-gray-600 mt-5">
              <span>Total Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="flex justify-between text-sm text-gray-600 mt-4">
              <span>Subtotal</span>
              <span>
                Rs. {total.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="flex justify-between text-sm text-gray-600 mt-4">
              <span>Delivery</span>
              <span className="text-gray-500">Calculated later</span>
            </div>

            <div className="border-t mt-5 pt-5 flex justify-between items-center">
              <span className="font-semibold text-sm">
                Total Amount
              </span>

              <span className="text-lg font-semibold">
                Rs. {total.toLocaleString("en-IN")}
              </span>
            </div>

            <button
              disabled
              className="w-full mt-6 bg-gray-300 text-gray-600 py-3 text-sm font-semibold cursor-not-allowed"
              title="Checkout will be available in a future step"
            >
              Checkout — Coming Soon
            </button>

            <p className="text-xs text-gray-400 text-center mt-3">
              Checkout functionality is not available yet.
            </p>
          </aside>

        </div>
      </div>
    </main>
  );
}
