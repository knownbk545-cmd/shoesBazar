
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#151515] text-white">

      {/* Newsletter */}
      <section className="border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 py-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <p className="text-orange-500 text-[10px] font-bold tracking-[4px]">
              STAY IN THE LOOP
            </p>
            <h2 className="text-3xl sm:text-4xl font-black mt-3">
              GOOD SHOES. GOOD NEWS.
            </h2>
            <p className="text-gray-400 text-sm mt-3">
              Discover new arrivals and latest collections.
            </p>
          </div>

          <Link
            href="/products"
            className="flex items-center gap-5 bg-orange-600 hover:bg-orange-700 px-8 py-4 text-xs font-bold tracking-widest transition"
          >
            EXPLORE COLLECTION
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* Main Footer */}
      <div className="max-w-[1400px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <Link href="/" className="text-3xl font-black tracking-tight">
              SHOES<span className="text-orange-500">BAZAR.</span>
            </Link>

            <p className="text-gray-400 text-sm leading-7 mt-6 max-w-xs">
              Step into style with footwear that brings together
              comfort, quality and modern design.
            </p>

            <div className="flex gap-5 mt-7">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-orange-500 transition text-sm"
              >
                Instagram
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-orange-500 transition text-sm"
              >
                Facebook
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-xs font-bold tracking-[2px] mb-7">
              SHOP
            </h3>
            <div className="space-y-5 text-sm text-gray-400">
              <Link href="/products" className="block hover:text-white transition">
                All Products
              </Link>
              <Link href="/products" className="block hover:text-white transition">
                New Arrivals
              </Link>
              <Link href="/products" className="block hover:text-white transition">
                Collections
              </Link>
            </div>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-xs font-bold tracking-[2px] mb-7">
              ACCOUNT
            </h3>
            <div className="space-y-5 text-sm text-gray-400">
              <Link href="/login" className="block hover:text-white transition">
                Login
              </Link>
              <Link href="/register" className="block hover:text-white transition">
                Create Account
              </Link>
              <Link href="/cart" className="block hover:text-white transition">
                Shopping Cart
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold tracking-[2px] mb-7">
              CONTACT
            </h3>
            <div className="space-y-5 text-sm text-gray-400">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="shrink-0 text-orange-500" />
                <p>Nepal</p>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-orange-500" />
                <a href="mailto:hello@shoesbazar.com" className="hover:text-white">
                  hello@shoesbazar.com
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-orange-500" />
                <p>Contact information coming soon</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} ShoesBazar. All rights reserved.
          </p>
          <p className="text-xs text-gray-500 tracking-wider">
            MADE FOR EVERY STEP.
          </p>
        </div>
      </div>

    </footer>
  );
}
