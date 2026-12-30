
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShoppingBag, Check } from "lucide-react";
import AddToCartButton from "@/components/AddToCartButton";

type Product = {
  _id: string;
  name: string;
  brand?: string;
  category?: string;
  price: number;
  size: number[];
  images: string[];
  description?: string;
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function getProduct(id: string): Promise<Product | null> {
  try {
    const response = await fetch(`${API_URL}/api/products/${id}`, {
      cache: "no-store",
    });

    if (!response.ok) return null;

    return await response.json();
  } catch (error) {
    console.error("Product fetch error:", error);
    return null;
  }
}

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-8">

        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-orange-600"
        >
          <ArrowLeft size={17} />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 mt-10">

          {/* Product Images */}
          <div>
            <div className="bg-gray-100 overflow-hidden">
              {product.images?.[0] ? (
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full aspect-square object-cover"
                />
              ) : (
                <div className="aspect-square flex items-center justify-center text-gray-400">
                  No Image Available
                </div>
              )}
            </div>

            {product.images?.length > 1 && (
              <div className="grid grid-cols-4 gap-3 mt-4">
                {product.images.slice(1).map((image, index) => (
                  <div key={index} className="bg-gray-100">
                    <img
                      src={image}
                      alt={`${product.name} ${index + 2}`}
                      className="w-full aspect-square object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="py-4">

            <p className="text-orange-600 text-xs font-bold tracking-[3px] uppercase">
              {product.brand || "SHOESBAZAR"}
            </p>

            <h1 className="text-3xl md:text-5xl font-black mt-4">
              {product.name}
            </h1>

            <p className="text-gray-500 mt-3">
              {product.category}
            </p>

            <p className="text-3xl font-bold mt-7">
              Rs. {product.price.toLocaleString("en-IN")}
            </p>

            <div className="border-t border-gray-200 mt-8 pt-7">
              <h2 className="font-bold text-sm mb-3">
                PRODUCT DESCRIPTION
              </h2>

              <p className="text-gray-600 text-sm leading-7">
                {product.description || "No description available."}
              </p>
            </div>

            {/* Available Sizes */}
            <div className="border-t border-gray-200 mt-8 pt-7">
              <h2 className="font-bold text-sm mb-4">
                AVAILABLE SIZES
              </h2>

              <div className="flex flex-wrap gap-3">
                {product.size?.map((size) => (
                  <span
                    key={size}
                    className="border border-gray-300 px-5 py-3 text-sm font-semibold"
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>

            {/* Add to Cart */}
            <AddToCartButton
              product={product}
              size={product.size || []}
            />

            <div className="flex items-center gap-2 text-green-700 text-sm mt-5">
              <Check size={17} />
              Product information loaded from ShoesBazar
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
