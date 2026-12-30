
import { getProducts } from "@/lib/products";
import ProductFilter from "@/components/ProductFilter";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <main className="min-h-screen bg-white">
      <section className="bg-[#111111] text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-orange-500 font-bold tracking-[4px] text-sm">
            SHOESBAZAR COLLECTION
          </p>

          <h1 className="text-4xl md:text-6xl font-black mt-4">
            FIND YOUR <span className="text-orange-500">STYLE.</span>
          </h1>

          <p className="text-gray-400 mt-4">
            Explore our latest footwear collection.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-14">
        <ProductFilter products={products} />
      </section>
    </main>
  );
}
