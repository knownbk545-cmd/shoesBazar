type Product = {
  _id: string;
  name: string;
  price: number;
  image?: string;
  description?: string;
};

export default function ProductCard({
  product,
}: {
  product: Product;
}) {
  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-lg">
      <div className="flex h-64 items-center justify-center bg-gray-100">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-6xl">👟</span>
        )}
      </div>

      <div className="p-4">
        <h2 className="text-lg font-bold">{product.name}</h2>

        <p className="mt-2 font-semibold text-gray-900">
          Rs. {product.price}
        </p>

        <p className="mt-2 text-sm text-gray-500">
          {product.description}
        </p>
      </div>
    </div>
  );
}