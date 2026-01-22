"use client";

import Link from 'next/link';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { companyName, phoneNumber, emailAddress, address } from '@/lib/data';

export default function Footer() {
  const phoneHref = `tel:${phoneNumber.replace(/[^0-9]/g, '')}`;

  return (
    <footer className="bg-[#1a1a1a] text-white border-t border-white/5 font-body">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Brand Column */}
          <div className="lg:col-span-1 space-y-6">
            <Link href="/" className="flex items-center gap-3 group">
              {/* Window Icon Logo */}
              <div className="relative w-12 h-12">
                <div className="absolute inset-0 border-2 border-primary bg-primary/10">
                  <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-[2px] p-1">
                    <div className="bg-primary/30"></div>
                    <div className="bg-primary/40"></div>
                    <div className="bg-primary/40"></div>
                    <div className="bg-primary/30"></div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-heading font-bold text-white leading-none uppercase">
                  Windows
                </span>
                <span className="text-sm font-bold tracking-widest text-primary uppercase">
                  Veterans GTA
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Professional window and door installation services for Toronto and the Greater Toronto Area.
              Quality products, expert installation, local team.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-white text-lg mb-6 uppercase tracking-wider">Company</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/#about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/#services" className="hover:text-primary transition-colors">Our Services</Link></li>
              <li><Link href="/#products" className="hover:text-primary transition-colors">Recent Projects</Link></li>
              <li><Link href="/locations" className="hover:text-primary transition-colors">Service Areas</Link></li>
              <li><Link href="/#contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-white text-lg mb-6 uppercase tracking-wider">Services</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/#services" className="hover:text-primary transition-colors">Window Replacement</Link></li>
              <li><Link href="/#services" className="hover:text-primary transition-colors">Entry Doors</Link></li>
              <li><Link href="/#services" className="hover:text-primary transition-colors">Patio & Sliding Doors</Link></li>
              <li><Link href="/#services" className="hover:text-primary transition-colors">French Doors</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-bold text-white text-lg mb-6 uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-6 text-sm">
              <li>
                <a href={phoneHref} className="flex items-start gap-4 group">
                  <Phone size={20} className="text-primary mt-1 group-hover:text-white transition-colors" />
                  <div>
                    <span className="block text-white font-heading font-bold text-lg mb-1">{phoneNumber}</span>
                    <span className="text-gray-500">Mon-Fri 8am-6pm</span>
                  </div>
                </a>
              </li>
              <li>
                <a href={`mailto:${emailAddress}`} className="flex items-center gap-4 group">
                  <Mail size={20} className="text-primary group-hover:text-white transition-colors" />
                  <span className="text-gray-400 group-hover:text-white transition-colors">{emailAddress}</span>
                </a>
              </li>
              <li className="flex items-start gap-4 text-gray-400">
                <MapPin size={20} className="text-primary mt-1" />
                <span>{address}<br/>Serving the Greater Toronto Area</span>
              </li>

              <li className="pt-4">
                 <a href="#contact" className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs hover:text-white transition-colors border-b-2 border-primary pb-1">
                   Contact Us <ArrowRight size={14} />
                 </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-gray-600 uppercase tracking-wider">
            <p>
              © {new Date().getFullYear()} {companyName}. All rights reserved.
            </p>
            <div className="flex gap-8">
              <Link href="/sitemap.xml" className="hover:text-white transition-colors">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
