
"use client";

import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

type Props = {
  product: {
    _id: string;
    name: string;
    price: number;
    images: string[];
  };
  size: number[];
};

export default function AddToCartButton({ product, size }: Props) {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  const handleAddToCart = () => {
    if (selectedSize === null) {
      setMessage("Please select a shoe size first.");
      return;
    }

    addToCart({
      _id: product._id,
      name: product.name,
      price: product.price,
      image: product.images?.[0] || "",
      size: selectedSize,
      quantity: 1,
    });

    setMessage("Product added to cart successfully!");
  };

  return (
    <div className="mt-8">
      <h3 className="font-bold text-sm mb-4">SELECT SIZE</h3>

      <div className="flex flex-wrap gap-3">
        {size.map((item) => (
          <button
            key={item}
            onClick={() => {
              setSelectedSize(item);
              setMessage("");
            }}
            className={`w-12 h-12 border font-semibold transition ${
              selectedSize === item
                ? "bg-black text-white border-black"
                : "border-gray-300 hover:border-black"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <button
        onClick={handleAddToCart}
        className="w-full mt-7 bg-black text-white py-4 font-bold flex justify-center items-center gap-3 hover:bg-orange-600 transition"
      >
        <ShoppingBag size={19} />
        ADD TO CART
      </button>

      {message && (
        <p className="mt-4 text-sm text-green-600">{message}</p>
      )}
    </div>
  );
}
