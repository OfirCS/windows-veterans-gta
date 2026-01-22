"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone } from 'lucide-react';
import { navLinks, phoneNumber } from '@/lib/data';

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3 group">
      {/* Clean Window Icon */}
      <div className="relative w-10 h-10">
        <div className="absolute inset-0 border-2 border-charcoal bg-white">
          <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-[2px] p-1">
            <div className="bg-primary/20"></div>
            <div className="bg-primary/30"></div>
            <div className="bg-primary/30"></div>
            <div className="bg-primary/20"></div>
          </div>
        </div>
      </div>

      <div className="flex flex-col">
        <span className="text-xl font-heading font-black tracking-tight text-charcoal leading-none">
          WINDOWS
        </span>
        <span className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
          Veterans GTA
        </span>
      </div>
    </Link>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-charcoal text-white py-2 text-xs font-bold tracking-widest hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-6 text-gray-400">
            <span>SERVING TORONTO & GTA</span>
          </div>
          <a href={`tel:${phoneNumber.replace(/[^0-9]/g, '')}`} className="hover:text-primary transition-colors flex items-center gap-2">
            <Phone size={14} className="text-primary" />
            <span className="text-white">{phoneNumber}</span>
          </a>
        </div>
      </div>

      <nav className={`bg-white sticky top-0 z-50 transition-all duration-300 border-b ${
        isScrolled ? 'border-gray-200 py-2 shadow-lg' : 'border-transparent py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center">

            <Logo />

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-bold uppercase tracking-wider text-gray-700 hover:text-primary transition-colors relative group py-2"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-6">
              <a
                href="#contact"
                className="bg-primary hover:bg-primary-dark text-white px-6 py-3 font-bold text-sm uppercase tracking-widest transition-all shadow-md"
              >
                Contact Us
              </a>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-gray-900 p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden bg-white border-t border-gray-100 overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-[32rem]' : 'max-h-0'
        }`}>
          <div className="px-6 py-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-4 py-3 text-lg font-bold text-gray-800 hover:text-primary hover:bg-gray-50 transition-colors uppercase"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="#contact"
              className="block w-full text-center mt-4 bg-primary text-white px-6 py-4 font-bold uppercase tracking-widest shadow-md"
              onClick={() => setIsOpen(false)}
            >
              Contact Us
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
