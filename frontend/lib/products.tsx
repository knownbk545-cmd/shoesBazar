export type Product = {
  _id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  images: string[];
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function getProducts(): Promise<Product[]> {
  try {
    const response = await fetch(`${API_URL}/api/products`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Unable to fetch products");
    }

    const data = await response.json();

    if (Array.isArray(data)) return data;
    if (Array.isArray(data.products)) return data.products;
    if (Array.isArray(data.data)) return data.data;

    return [];
  } catch (error) {
    console.error("Product Fetch Error:", error);
    return [];
  } 
}