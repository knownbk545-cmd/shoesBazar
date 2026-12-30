
const products = [
  {
    id: 1,
    name: "Nike Air Max",
    category: "Running Shoes",
    price: "Rs. 12,000",
    oldPrice: "Rs. 14,000",
    color: "bg-orange-50",
    emoji: "👟",
    tag: "Popular",
  },
  {
    id: 2,
    name: "Adidas Ultraboost",
    category: "Sports Shoes",
    price: "Rs. 10,500",
    oldPrice: "Rs. 12,000",
    color: "bg-blue-50",
    emoji: "👟",
    tag: "New",
  },
  {
    id: 3,
    name: "Puma Sneakers",
    category: "Casual Shoes",
    price: "Rs. 8,500",
    oldPrice: "Rs. 10,000",
    color: "bg-green-50",
    emoji: "👟",
    tag: "Sale",
  },
  {
    id: 4,
    name: "New Balance 574",
    category: "Lifestyle Shoes",
    price: "Rs. 11,000",
    oldPrice: "Rs. 13,000",
    color: "bg-purple-50",
    emoji: "👟",
    tag: "Trending",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-gray-900">

      {/* Announcement Bar */}
      <div className="bg-black px-4 py-2 text-center text-xs text-white sm:text-sm">
        Free delivery on orders above Rs. 5,000 | Shop Now!
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b bg-white shadow-sm">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

          {/* Logo */}
          <a href="/" className="text-2xl font-black tracking-tight">
            Shoes<span className="text-orange-500">Bazar.</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 text-sm font-semibold md:flex">
            <a href="/" className="hover:text-orange-500">Home</a>
            <a href="#products" className="hover:text-orange-500">Shop</a>
            <a href="#categories" className="hover:text-orange-500">Categories</a>
            <a href="#about" className="hover:text-orange-500">About</a>
            <a href="#contact" className="hover:text-orange-500">Contact</a>
          </div>

          {/* Navbar Actions */}
          <div className="flex items-center gap-3">
            <a href="/login" className="hidden text-sm font-semibold hover:text-orange-500 sm:block">
              Login
            </a>

            <a
              href="/cart"
              className="rounded-full bg-orange-500 px-4 py-2 text-sm font-bold text-white hover:bg-orange-600"
            >
              Cart (0)
            </a>

            {/* Mobile Menu */}
            <details className="relative md:hidden">
              <summary className="cursor-pointer list-none rounded-lg border px-3 py-2 font-bold">
                ☰
              </summary>

              <div className="absolute right-0 top-12 w-48 rounded-xl border bg-white p-4 shadow-xl">
                <div className="flex flex-col gap-4 text-sm font-semibold">
                  <a href="/" className="hover:text-orange-500">Home</a>
                  <a href="#products" className="hover:text-orange-500">Shop</a>
                  <a href="#categories" className="hover:text-orange-500">Categories</a>
                  <a href="#about" className="hover:text-orange-500">About</a>
                  <a href="#contact" className="hover:text-orange-500">Contact</a>
                  <a href="/login" className="text-orange-500">Login / Register</a>
                </div>
              </div>
            </details>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="bg-gray-950 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24 lg:px-8">

          <div>
            <span className="inline-block rounded-full bg-orange-500/20 px-4 py-2 text-xs font-bold uppercase tracking-widest text-orange-400">
              Step Into Style
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight sm:text-5xl lg:text-7xl">
              Find Your
              <span className="block text-orange-500">
                Perfect Shoes.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-7 text-gray-400 sm:text-base">
              Discover the latest collection of premium sneakers,
              sports shoes and casual footwear. Style and comfort
              for every step of your journey.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#products"
                className="rounded-lg bg-orange-500 px-7 py-3 font-bold text-white transition hover:bg-orange-600"
              >
                Shop Collection →
              </a>

              <a
                href="#about"
                className="rounded-lg border border-gray-600 px-7 py-3 font-semibold hover:bg-white hover:text-black"
              >
                Discover More
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 border-t border-gray-800 pt-8">
              <div>
                <h3 className="text-2xl font-black">500+</h3>
                <p className="mt-1 text-xs text-gray-400">Shoe Styles</p>
              </div>
              <div>
                <h3 className="text-2xl font-black">1K+</h3>
                <p className="mt-1 text-xs text-gray-400">Happy Customers</p>
              </div>
              <div>
                <h3 className="text-2xl font-black">100%</h3>
                <p className="mt-1 text-xs text-gray-400">Quality Focus</p>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative flex min-h-72 items-center justify-center sm:min-h-96">
            <div className="absolute h-64 w-64 rounded-full bg-orange-500/20 blur-3xl sm:h-80 sm:w-80" />
            <div className="relative flex h-64 w-full max-w-md rotate-[-5deg] items-center justify-center rounded-3xl border border-white/10 bg-gradient-to-br from-gray-800 to-gray-950 shadow-2xl sm:h-80">
              <span className="text-8xl drop-shadow-2xl sm:text-9xl">👟</span>
              <div className="absolute bottom-5 right-5 rounded-xl bg-orange-500 px-4 py-2 text-sm font-bold">
                New Collection
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">

        <div className="mb-8 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-orange-500">
            Find Your Style
          </p>
          <h2 className="mt-2 text-3xl font-black sm:text-4xl">
            Shop By Category
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            ["Running Shoes", "🏃", "bg-orange-50"],
            ["Sports Shoes", "⚽", "bg-blue-50"],
            ["Casual Shoes", "👟", "bg-green-50"],
            ["Formal Shoes", "👞", "bg-purple-50"],
          ].map(([name, emoji, color]) => (
            <a
              href="#products"
              key={name}
              className={`${color} rounded-2xl p-6 text-center transition hover:-translate-y-1 hover:shadow-lg sm:p-8`}
            >
              <span className="text-4xl">{emoji}</span>
              <h3 className="mt-4 text-sm font-bold sm:text-base">
                {name}
              </h3>
              <p className="mt-2 text-xs text-gray-500">Explore Collection →</p>
            </a>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="bg-gray-50 px-6 py-16 lg:px-8">

        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-orange-500">
                Our Collection
              </p>
              <h2 className="mt-2 text-3xl font-black sm:text-4xl">
                Featured Products
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Explore our latest shoe collection.
              </p>
            </div>

            <a href="/products" className="text-sm font-bold text-orange-500 hover:underline">
              View All Products →
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className={`relative flex h-56 items-center justify-center ${product.color}`}>
                  <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold">
                    {product.tag}
                  </span>

                  <span className="text-7xl transition duration-300 group-hover:scale-125">
                    {product.emoji}
                  </span>
                </div>

                <div className="p-5">
                  <p className="text-xs font-medium text-gray-400">
                    {product.category}
                  </p>

                  <h3 className="mt-2 text-lg font-bold">
                    {product.name}
                  </h3>

                  <div className="mt-3 flex items-center gap-2">
                    <span className="font-extrabold text-orange-500">
                      {product.price}
                    </span>
                    <span className="text-xs text-gray-400 line-through">
                      {product.oldPrice}
                    </span>
                  </div>

                  <a
                    href={`/products/${product.id}`}
                    className="mt-5 block w-full rounded-lg bg-gray-950 py-3 text-center text-sm font-bold text-white transition hover:bg-orange-500"
                  >
                    View Details →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2 lg:px-8">

        <div className="flex min-h-64 items-center justify-center rounded-3xl bg-orange-50">
          <span className="text-9xl">👟</span>
        </div>

        <div>
          <p className="font-bold uppercase tracking-widest text-orange-500">
            About ShoesBazar
          </p>

          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            Quality Shoes For Every Step
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-500">
            ShoesBazar brings together stylish footwear for everyday
            comfort, sports and special occasions. Explore your
            favourite styles and find shoes that match your lifestyle.
          </p>

          <a
            href="#products"
            className="mt-7 inline-block rounded-lg bg-orange-500 px-7 py-3 font-bold text-white hover:bg-orange-600"
          >
            Explore Shoes
          </a>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-orange-500 px-6 py-14 text-center text-white">
        <h2 className="text-2xl font-black sm:text-3xl">
          Stay Updated With ShoesBazar
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-orange-50">
          Discover new arrivals, latest collections and special offers.
        </p>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-950 px-6 py-12 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">

          <div>
            <h2 className="text-2xl font-black">
              Shoes<span className="text-orange-500">Bazar.</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-gray-400">
              Your destination for stylish, comfortable and quality footwear.
            </p>
          </div>

          <div>
            <h3 className="font-bold">Quick Links</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-gray-400">
              <a href="/" className="hover:text-orange-500">Home</a>
              <a href="#products" className="hover:text-orange-500">Products</a>
              <a href="#about" className="hover:text-orange-500">About Us</a>
              <a href="#contact" className="hover:text-orange-500">Contact</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Customer Service</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-gray-400">
              <a href="/login">My Account</a>
              <a href="/cart">Shopping Cart</a>
              <a href="/orders">My Orders</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Contact Us</h3>
            <div className="mt-4 space-y-3 text-sm text-gray-400">
              <p>📍 Nepal</p>
              <p>📧 support@shoesbazar.com</p>
              <p>📞 +977 9800000000</p>
            </div>
          </div>

        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-gray-800 pt-6 text-center text-xs text-gray-500">
          © 2026 ShoesBazar. All rights reserved.
        </div>
      </footer>

    </main>
  );
}
