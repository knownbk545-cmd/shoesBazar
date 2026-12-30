
"use client";

import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface Product {
    _id: string;
    name: string;
    brand: string;
    price: number;
    category: string;
    size: number[];
    description: string;
    images: string[];
}

export default function AdminProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [search, setSearch] = useState("");

    const [form, setForm] = useState({
        name: "",
        brand: "",
        price: "",
        category: "",
        size: "",
        description: "",
    });

    const [images, setImages] = useState<FileList | null>(null);

    // GET PRODUCTS
    async function fetchProducts() {
        try {
            const response = await fetch(`${API_URL}/api/products`, {
                credentials: "include",
            });

            if (!response.ok) throw new Error("Unable to load products");

            const data = await response.json();

            setProducts(data.products || []);
        } catch (error) {
            alert(error instanceof Error ? error.message : "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchProducts();
    }, []);

    // INPUT CHANGE
    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    // RESET FORM
    function resetForm() {
        setForm({
            name: "",
            brand: "",
            price: "",
            category: "",
            size: "",
            description: "",
        });

        setImages(null);
        setEditingId(null);

        const fileInput = document.getElementById(
            "productImages"
        ) as HTMLInputElement | null;

        if (fileInput) fileInput.value = "";
    }

    // ADD / UPDATE PRODUCT
    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!API_URL) {
            alert("API URL is not configured.");
            return;
        }

        const sizes = form.size
            .split(",")
            .map((value) => Number(value.trim()))
            .filter((value) => Number.isFinite(value) && value > 0);

        if (sizes.length === 0) {
            alert("Enter valid shoe sizes, for example: 40, 41, 42");
            return;
        }

        if (!editingId && (!images || images.length === 0)) {
            alert("Please select at least one product image.");
            return;
        }

        const formData = new FormData();

        formData.append("name", form.name);
        formData.append("brand", form.brand);
        formData.append("price", form.price);
        formData.append("category", form.category);
        formData.append("size", JSON.stringify(sizes));
        formData.append("description", form.description);

        if (images) {
            Array.from(images).forEach((image) => {
                formData.append("images", image);
            });
        }

        try {
            setSaving(true);

            const url = editingId
                ? `${API_URL}/api/products/${editingId}`
                : `${API_URL}/api/products/add`;

            const response = await fetch(url, {
                method: editingId ? "PUT" : "POST",
                credentials: "include",
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Product operation failed");
            }

            alert(editingId ? "Product updated successfully!" : "Product added successfully!");

            resetForm();
            await fetchProducts();
        } catch (error) {
            alert(error instanceof Error ? error.message : "Something went wrong");
        } finally {
            setSaving(false);
        }
    }

    // EDIT PRODUCT
    function handleEdit(product: Product) {
        setEditingId(product._id);

        setForm({
            name: product.name,
            brand: product.brand,
            price: String(product.price),
            category: product.category,
            size: product.size.join(", "),
            description: product.description,
        });

        setImages(null);

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // DELETE PRODUCT
    async function handleDelete(id: string) {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        try {
            const response = await fetch(`${API_URL}/api/products/${id}`, {
                method: "DELETE",
                credentials: "include",
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Delete failed");
            }

            alert("Product deleted successfully!");

            setProducts((previous) =>
                previous.filter((product) => product._id !== id)
            );
        } catch (error) {
            alert(error instanceof Error ? error.message : "Something went wrong");
        }
    }

    const filteredProducts = products.filter((product) =>
        `${product.name} ${product.brand} ${product.category}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <main className="min-h-screen bg-gray-100 p-4 sm:p-8">
            <div className="max-w-7xl mx-auto">

                <h1 className="text-3xl font-bold text-gray-900">
                    Product Management
                </h1>

                <p className="text-gray-500 mt-2 mb-8">
                    Add, update and manage ShoesBazar products.
                </p>

                {/* PRODUCT FORM */}
                <section className="bg-white rounded-xl shadow p-5 sm:p-7 mb-8">

                    <h2 className="text-xl font-bold mb-5">
                        {editingId ? "Update Product" : "Add New Product"}
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            <input
                                name="name"
                                placeholder="Product Name"
                                value={form.name}
                                onChange={handleChange}
                                className="border rounded-lg p-3 w-full"
                                required
                            />

                            <input
                                name="brand"
                                placeholder="Brand"
                                value={form.brand}
                                onChange={handleChange}
                                className="border rounded-lg p-3 w-full"
                                required
                            />

                            <input
                                name="price"
                                type="number"
                                min="0"
                                placeholder="Price"
                                value={form.price}
                                onChange={handleChange}
                                className="border rounded-lg p-3 w-full"
                                required
                            />

                            <input
                                name="category"
                                placeholder="Category (Running, Sports, Casual)"
                                value={form.category}
                                onChange={handleChange}
                                className="border rounded-lg p-3 w-full"
                                required
                            />

                            <input
                                name="size"
                                placeholder="Sizes: 40, 41, 42, 43"
                                value={form.size}
                                onChange={handleChange}
                                className="border rounded-lg p-3 w-full"
                                required
                            />

                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Product Images
                                </label>

                                <input
                                    id="productImages"
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    onChange={(e) => setImages(e.target.files)}
                                    className="border rounded-lg p-2 w-full"
                                    required={!editingId}
                                />

                                <p className="text-xs text-gray-500 mt-1">
                                    Select images. Leave empty when keeping existing images.
                                </p>
                            </div>

                        </div>

                        <textarea
                            name="description"
                            placeholder="Product Description"
                            value={form.description}
                            onChange={handleChange}
                            className="border rounded-lg p-3 w-full min-h-28"
                            required
                        />

                        <div className="flex flex-wrap gap-3">

                            <button
                                type="submit"
                                disabled={saving}
                                className="bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white px-6 py-3 rounded-lg font-semibold"
                            >
                                {saving
                                    ? "Please wait..."
                                    : editingId
                                        ? "Update Product"
                                        : "Add Product"}
                            </button>

                            {editingId && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="bg-gray-200 hover:bg-gray-300 px-6 py-3 rounded-lg font-semibold"
                                >
                                    Cancel Edit
                                </button>
                            )}

                        </div>

                    </form>
                </section>

                {/* PRODUCT LIST */}
                <section className="bg-white rounded-xl shadow p-5 sm:p-7">

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">

                        <h2 className="text-xl font-bold">
                            All Products ({products.length})
                        </h2>

                        <input
                            type="search"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="border rounded-lg p-3 w-full sm:w-72"
                        />

                    </div>

                    {loading ? (
                        <p className="text-gray-500">Loading products...</p>
                    ) : filteredProducts.length === 0 ? (
                        <p className="text-gray-500">No products found.</p>
                    ) : (

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                            {filteredProducts.map((product) => (

                                <div
                                    key={product._id}
                                    className="border rounded-xl overflow-hidden"
                                >

                                    {product.images?.[0] ? (
                                        <img
                                            src={product.images[0]}
                                            alt={product.name}
                                            className="w-full h-48 object-cover"
                                        />
                                    ) : (
                                        <div className="h-48 bg-gray-100 flex items-center justify-center">
                                            No Image
                                        </div>
                                    )}

                                    <div className="p-4">

                                        <h3 className="font-bold text-lg">
                                            {product.name}
                                        </h3>

                                        <p className="text-gray-500 text-sm">
                                            {product.brand} · {product.category}
                                        </p>

                                        <p className="text-orange-600 font-bold mt-2">
                                            Rs. {product.price}
                                        </p>

                                        <p className="text-sm text-gray-500 mt-1">
                                            Sizes: {product.size?.join(", ")}
                                        </p>

                                        <div className="flex gap-3 mt-4">

                                            <button
                                                onClick={() => handleEdit(product)}
                                                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => handleDelete(product._id)}
                                                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg"
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </div>
                                </div>

                            ))}

                        </div>
                    )}

                </section>

            </div>
        </main>
    );
}
