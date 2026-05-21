import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Area */}
          <div className="shrink-0 flex items-center cursor-pointer">
            <Link to="/">
              <span className="text-2xl font-bold text-white tracking-wider uppercase">
                GLOSS<span className="text-red-600">LAB</span>
              </span>
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link
              to="/"
              className="text-zinc-300 hover:text-white transition-colors text-sm font-semibold uppercase tracking-wide"
            >
              Home
            </Link>
            <Link
              to="/#about"
              className="text-zinc-300 hover:text-white transition-colors text-sm font-semibold uppercase tracking-wide"
            >
              About Us
            </Link>
            <Link
              to="/#services"
              className="text-zinc-300 hover:text-white transition-colors text-sm font-semibold uppercase tracking-wide"
            >
              Services
            </Link>

            {/* FIX: Changed from "/gallery" to "/#gallery" */}
            <Link
              to="/#gallery"
              className="text-zinc-300 hover:text-white transition-colors text-sm font-semibold uppercase tracking-wide"
            >
              Gallery
            </Link>

            <Link
              to="/#contact"
              className="text-zinc-300 hover:text-white transition-colors text-sm font-semibold uppercase tracking-wide"
            >
              Contact Us
            </Link>
          </div>

          {/* Call to Action Button */}
          <div className="hidden md:flex items-center">
            <Link
              to="/#contact"
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded font-bold transition-colors uppercase tracking-wider text-sm shadow-[0_0_15px_rgba(220,38,38,0.3)]"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Icon (Hamburger) */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-300 hover:text-white p-2"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-zinc-950 border-b border-zinc-800">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 flex flex-col">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="px-3 py-2 text-base font-medium text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-md"
            >
              Home
            </Link>
            <Link
              to="/#about"
              onClick={() => setIsOpen(false)}
              className="px-3 py-2 text-base font-medium text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-md"
            >
              About Us
            </Link>
            <Link
              to="/#services"
              onClick={() => setIsOpen(false)}
              className="px-3 py-2 text-base font-medium text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-md"
            >
              Services
            </Link>
            <Link
              to="/#gallery"
              onClick={() => setIsOpen(false)}
              className="px-3 py-2 text-base font-medium text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-md"
            >
              Gallery
            </Link>
            <Link
              to="/#contact"
              onClick={() => setIsOpen(false)}
              className="px-3 py-2 text-base font-medium text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-md"
            >
              Contact Us
            </Link>
            <Link
              to="/#contact"
              onClick={() => setIsOpen(false)}
              className="w-full bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded font-bold transition-colors uppercase tracking-wider text-sm"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
