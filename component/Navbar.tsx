"use client";
import { useState } from "react";
import Link from "next/link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-[#303035] shadow-md">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-2">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-white">
          Coffee <span className="text-[#C06B3E]">.</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-[white] font-medium">
          <li><Link href="/" className="hover:text-[#C06B3E] transition">Home</Link></li>
          <li><Link href="/products" className="hover:text-[#C06B3E] transition">Products</Link></li>
          <li><Link href="/testimonies" className="hover:text-[#C06B3E] `transition">Testimonials</Link></li>
          <li><Link href="/about" className="hover:text-[#C06B3E] transition">About Us</Link></li>
          <li><Link href="/contact" className="hover:text-[#C06B3E] transition">Contact Us</Link></li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className={`block w-6 h-0.5 bg-black transition-all duration-300 ${isOpen ? "rotate-45 translate-y-1.5" : ""}`}></span>
          <span className={`block w-6 h-0.5 bg-black transition-all duration-300 ${isOpen ? "opacity-0" : ""}`}></span>
          <span className={`block w-6 h-0.5 bg-black transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-1.5" : ""}`}></span>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 py-4" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col items-center gap-6 text-gray-700 font-medium">
          <li><Link href="/" onClick={() => setIsOpen(false)}>Home</Link></li>
          <li><Link href="/products" onClick={() => setIsOpen(false)}>Products</Link></li>
          <li><Link href="/testimonies" onClick={() => setIsOpen(false)}>Testimonials</Link></li>
          <li><Link href="/about" onClick={() => setIsOpen(false)}>About Us</Link></li>
          <li><Link href="/contact" onClick={() => setIsOpen(false)}>Contact Us</Link></li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;