
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Package,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  ImagePlus,
  RefreshCw,
  ShoppingBag,
  Layers,
  IndianRupee,
} from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "customer";
}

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

const initialForm = {
  name: "",
  brand: "",
  price: "",
  category: "",
  size: "",
  description: "",
};

export default function AdminProductsPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const [images, setImages] = useState<FileList | null>(null);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] =
    useState<"success" | "error">("success");

  const [form, setForm] = useState(initialForm);

  // MESSAGE
  function showMessage(
    text: string,
    type: "success" | "error" = "success"
  ) {
    setMessage(text);
    setMessageType(type);
  }

  // ADMIN AUTHENTICATION
  async function checkAdmin() {
    try {
      const response = await fetch(`${API_URL}/api/users/me`, {
        credentials: "include",
        cache: "no-store",
      });

      if (!response.ok) {
        window.location.replace("/login");
        return;
      }

      const data = await response.json();
      const user = data.user as User;

      if (user.role !== "admin") {
        window.location.replace("/");
        return;
      }

      setIsAdmin(true);
    } catch {
      window.location.replace("/login");
    } finally {
      setCheckingAuth(false);
    }
  }

  // FETCH PRODUCTS
  async function fetchProducts() {
    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/products`, {
        credentials: "include",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load products.");
      }

      setProducts(data.products || []);
    } catch (error) {
      showMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  }

  // CHECK ADMIN WHEN PAGE LOADS
  useEffect(() => {
    checkAdmin();
  }, []);

  // FETCH PRODUCTS AFTER ADMIN VERIFICATION
  useEffect(() => {
    if (isAdmin) {
      fetchProducts();
    }
  }, [isAdmin]);

  // INPUT CHANGE
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  }

  // RESET FORM
  function resetForm() {
    setForm(initialForm);
    setImages(null);
    setImagePreviews([]);
    setEditingId(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  // IMAGE CHANGE
  function handleImageChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const files = e.target.files;

    if (!files) return;

    if (files.length > 5) {
      showMessage("You can upload a maximum of 5 images.", "error");
      e.target.value = "";
      return;
    }

    const invalidFile = Array.from(files).find(
      (file) => !file.type.startsWith("image/")
    );

    if (invalidFile) {
      showMessage("Please select valid image files.", "error");
      e.target.value = "";
      return;
    }

    setImages(files);

    const previews = Array.from(files).map((file) =>
      URL.createObjectURL(file)
    );

    setImagePreviews((previous) => {
      previous.forEach((url) => URL.revokeObjectURL(url));
      return previews;
    });

    setMessage("");
  }

  // CLEAN IMAGE PREVIEW URLS
  useEffect(() => {
    return () => {
      imagePreviews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [imagePreviews]);

  // ADD / UPDATE PRODUCT
  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();
    setMessage("");

    const sizes = form.size
      .split(",")
      .map((value) => Number(value.trim()));

    if (
      !form.size.trim() ||
      sizes.some(
        (size) => !Number.isFinite(size) || size <= 0
      )
    ) {
      showMessage(
        "Enter valid shoe sizes: 40, 41, 42, 43.",
        "error"
      );
      return;
    }

    if (
      !Number.isFinite(Number(form.price)) ||
      Number(form.price) <= 0
    ) {
      showMessage("Enter a valid product price.", "error");
      return;
    }

    if (!editingId && (!images || images.length === 0)) {
      showMessage(
        "Please select at least one product image.",
        "error"
      );
      return;
    }

    const formData = new FormData();

    formData.append("name", form.name.trim());
    formData.append("brand", form.brand.trim());
    formData.append("price", form.price);
    formData.append("category", form.category.trim());
    formData.append("size", JSON.stringify(sizes));
    formData.append("description", form.description.trim());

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
        throw new Error(
          data.message || "Product operation failed."
        );
      }

      showMessage(
        editingId
          ? "Product updated successfully!"
          : "Product added successfully!",
        "success"
      );

      resetForm();
      await fetchProducts();
    } catch (error) {
      showMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  }

  // EDIT PRODUCT
  function handleEdit(product: Product) {
    setEditingId(product._id);

    setForm({
      name: product.name,
      brand: product.brand || "",
      price: String(product.price),
      category: product.category || "",
      size: product.size?.join(", ") || "",
      description: product.description || "",
    });

    setImages(null);
    setImagePreviews([]);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  // DELETE PRODUCT
  async function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      const response = await fetch(
        `${API_URL}/api/products/${id}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed.");
      }

      setProducts((previous) =>
        previous.filter((product) => product._id !== id)
      );

      if (editingId === id) {
        resetForm();
      }

      showMessage("Product deleted successfully!", "success");
    } catch (error) {
      showMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong.",
        "error"
      );
    } finally {
      setDeletingId(null);
    }
  }

  // SEARCH PRODUCTS
  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.brand} ${product.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // DASHBOARD TOTAL
  const totalValue = products.reduce(
    (total, product) => total + product.price,
    0
  );

  // AUTH LOADING
  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f6f6f4]">
        <div className="text-center">
          <RefreshCw
            size={28}
            className="animate-spin mx-auto text-orange-600"
          />
          <p className="text-gray-600 mt-3">
            Verifying admin access...
          </p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <main className="min-h-screen bg-[#f6f6f4]">

      {/* HEADER */}
      <header className="bg-[#171717] text-white">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 py-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xl font-bold tracking-tight">
              SHOES<span className="text-orange-500">BAZAR.</span>
            </p>
            <p className="text-[10px] text-gray-400 tracking-[2px] mt-1">
              ADMINISTRATION PANEL
            </p>
          </div>

          <a
            href="/"
            className="text-xs font-medium border border-white/20 px-4 py-2.5 rounded-lg hover:bg-white hover:text-black transition"
          >
            View Website
          </a>
        </div>
      </header>

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 py-9">

        {/* PAGE TITLE */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-orange-600 text-xs font-bold tracking-[2px]">
              STORE MANAGEMENT
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#202020] mt-2">
              Product Management
            </h1>

            <p className="text-gray-500 text-sm mt-2">
              Manage your store products, inventory and collections.
            </p>
          </div>

          <button
            onClick={() => {
              resetForm();
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
            className="flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-5 py-3 rounded-lg text-sm font-semibold transition"
          >
            <Plus size={18} />
            Add New Product
          </button>
        </div>

        {/* DASHBOARD CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">

          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Total Products
                </p>
                <h2 className="text-2xl font-bold mt-2">
                  {products.length}
                </h2>
              </div>
              <div className="w-11 h-11 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center">
                <Package size={22} />
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Categories</p>
                <h2 className="text-2xl font-bold mt-2">
                  {new Set(
                    products.map((product) => product.category)
                  ).size}
                </h2>
              </div>
              <div className="w-11 h-11 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <Layers size={22} />
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Total Product Value
                </p>
                <h2 className="text-xl font-bold mt-2">
                  Rs. {totalValue.toLocaleString("en-IN")}
                </h2>
              </div>
              <div className="w-11 h-11 rounded-lg bg-green-50 text-green-600 flex items-center justify-center">
                <IndianRupee size={22} />
              </div>
            </div>
          </div>

        </div>

        {/* MESSAGE */}
        {message && (
          <div
            role="status"
            className={`mb-6 px-4 py-3 rounded-lg text-sm border ${
              messageType === "success"
                ? "bg-green-50 text-green-700 border-green-200"
                : "bg-red-50 text-red-700 border-red-200"
            }`}
          >
            {message}
          </div>
        )}

        {/* PRODUCT FORM */}
        <section className="bg-white border border-gray-100 rounded-xl shadow-sm mb-8">

          <div className="px-5 sm:px-7 py-5 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#202020]">
                {editingId ? "Update Product" : "Add New Product"}
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                Enter product information below.
              </p>
            </div>

            {editingId && (
              <span className="text-xs font-semibold text-orange-600 bg-orange-50 px-3 py-2 rounded-lg">
                EDIT MODE
              </span>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-5 sm:p-7 space-y-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Product Name
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Example: Nike Air Max"
                  className="admin-input"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Brand
                </label>
                <input
                  name="brand"
                  value={form.brand}
                  onChange={handleChange}
                  placeholder="Example: Nike"
                  className="admin-input"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Price (Rs.)
                </label>
                <input
                  name="price"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="Enter price"
                  className="admin-input"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Category
                </label>
                <input
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  placeholder="Running, Sports, Casual..."
                  className="admin-input"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Available Sizes
                </label>
                <input
                  name="size"
                  value={form.size}
                  onChange={handleChange}
                  placeholder="40, 41, 42, 43"
                  className="admin-input"
                  required
                />
                <p className="text-xs text-gray-400 mt-1">
                  Separate sizes using commas.
                </p>
              </div>

              {/* IMAGE UPLOAD */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Product Images
                </label>

                <label className="flex items-center gap-3 border border-dashed border-gray-300 rounded-lg p-3 cursor-pointer hover:border-orange-500 transition">
                  <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-lg flex items-center justify-center">
                    <ImagePlus size={20} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Choose Product Images
                    </p>
                    <p className="text-xs text-gray-400">
                      Maximum 5 images
                    </p>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageChange}
                    className="hidden"
                    required={!editingId}
                  />
                </label>

                {imagePreviews.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {imagePreviews.map((src, index) => (
                      <img
                        key={src}
                        src={src}
                        alt={`Preview ${index + 1}`}
                        className="w-16 h-16 object-cover rounded-lg border"
                      />
                    ))}
                  </div>
                )}

                {editingId && (
                  <p className="text-xs text-gray-400 mt-2">
                    Leave empty to keep existing images.
                  </p>
                )}
              </div>

            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Product Description
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Write product details..."
                className="admin-input min-h-28 resize-y"
                required
              />
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white px-6 py-3 rounded-lg text-sm font-semibold transition"
              >
                {saving ? (
                  <RefreshCw size={17} className="animate-spin" />
                ) : editingId ? (
                  <Pencil size={17} />
                ) : (
                  <Plus size={18} />
                )}

                {saving
                  ? "Please wait..."
                  : editingId
                    ? "Update Product"
                    : "Save Product"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-5 py-3 rounded-lg text-sm font-semibold transition"
                >
                  <X size={17} />
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* PRODUCT LIST */}
        <section className="bg-white border border-gray-100 rounded-xl shadow-sm">

          <div className="p-5 sm:p-7 border-b border-gray-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

              <div>
                <h2 className="text-lg font-bold">
                  All Products
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  {filteredProducts.length} products found
                </p>
              </div>

              <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 w-full sm:w-72">
                <Search size={18} className="text-gray-400" />

                <input
                  type="search"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full py-3 text-sm outline-none"
                />
              </div>

            </div>
          </div>

          <div className="p-5 sm:p-7">

            {loading ? (
              <div className="py-16 text-center">
                <RefreshCw
                  size={25}
                  className="animate-spin mx-auto text-orange-600"
                />
                <p className="text-sm text-gray-500 mt-3">
                  Loading products...
                </p>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="py-16 text-center">
                <ShoppingBag
                  size={35}
                  className="mx-auto text-gray-300"
                />
                <h3 className="font-semibold mt-4">
                  No products found
                </h3>
                <p className="text-sm text-gray-500 mt-2">
                  Try another search or add a new product.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

                {filteredProducts.map((product) => (
                  <article
                    key={product._id}
                    className="group border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition duration-300"
                  >
                    <div className="relative bg-[#f5f5f5] h-52 overflow-hidden">

                      {product.images?.[0] ? (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                          <ImagePlus size={30} />
                        </div>
                      )}

                      <span className="absolute top-3 left-3 bg-white/95 text-gray-700 text-[10px] font-bold px-3 py-1.5 rounded-full">
                        {product.category}
                      </span>
                    </div>

                    <div className="p-4">
                      <p className="text-xs text-gray-400 font-medium">
                        {product.brand}
                      </p>

                      <h3 className="font-bold text-sm mt-1 truncate">
                        {product.name}
                      </h3>

                      <p className="text-orange-600 font-bold text-base mt-3">
                        Rs. {product.price.toLocaleString("en-IN")}
                      </p>

                      <p className="text-xs text-gray-500 mt-2">
                        Available Sizes: {product.size?.join(", ")}
                      </p>

                      <div className="grid grid-cols-2 gap-2 mt-5">
                        <button
                          onClick={() => handleEdit(product)}
                          className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 py-2.5 rounded-lg text-xs font-semibold transition"
                        >
                          <Pencil size={14} />
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(product._id)}
                          disabled={deletingId === product._id}
                          className="flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 py-2.5 rounded-lg text-xs font-semibold transition disabled:opacity-50"
                        >
                          {deletingId === product._id ? (
                            <RefreshCw
                              size={14}
                              className="animate-spin"
                            />
                          ) : (
                            <Trash2 size={14} />
                          )}
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
