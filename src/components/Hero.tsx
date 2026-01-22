"use client";

import { Phone, CheckCircle, Star } from 'lucide-react';
import { phoneNumber } from '@/lib/data';

export default function Hero() {
  const phoneHref = `tel:${phoneNumber.replace(/[^0-9]/g, '')}`;

  return (
    <section className="relative min-h-[850px] flex items-center bg-gray-800">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/services/residential-1.jpg"
          alt="Professional Door Installation Toronto"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 w-full pt-20 pb-24">
        <div className="grid lg:grid-cols-12 gap-12 items-center">

          {/* Main Content */}
          <div className="lg:col-span-7">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 font-heading uppercase tracking-tight drop-shadow-md">
              Window & Door <br/>
              <span className="text-primary drop-shadow-sm">Experts</span>
            </h1>

            <p className="text-xl text-white/95 mb-8 leading-relaxed max-w-xl font-light drop-shadow-sm">
              Professional window replacement and door installation for Toronto and GTA homeowners.
              Quality products, expert installation, local team.
            </p>

            <div className="flex flex-wrap gap-y-3 gap-x-6 mb-10 text-white font-medium text-lg drop-shadow-sm">
               <span className="flex items-center gap-2"><CheckCircle className="text-primary" size={22} /> Licensed & Insured</span>
               <span className="flex items-center gap-2"><CheckCircle className="text-primary" size={22} /> Local GTA Team</span>
               <span className="flex items-center gap-2"><CheckCircle className="text-primary" size={22} /> Quality Products</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={phoneHref}
                className="bg-primary hover:bg-primary-dark text-white px-8 py-4 font-bold text-center uppercase tracking-wide transition-all shadow-lg flex items-center justify-center gap-2 text-lg"
              >
                <Phone size={20} /> {phoneNumber}
              </a>
              <a
                href="#contact"
                className="bg-white hover:bg-gray-100 text-black px-8 py-4 font-bold text-center uppercase tracking-wide transition-all shadow-lg text-lg"
              >
                Contact Us
              </a>
            </div>

            {/* Trust Badges */}
            <div className="mt-12 flex flex-wrap items-center gap-4">
              <div className="bg-white px-4 py-2 flex items-center gap-2 shadow-md">
                <div className="flex text-primary">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                </div>
                <span className="text-charcoal font-bold text-sm">5-Star Rated</span>
              </div>
              <div className="bg-white px-4 py-2 shadow-md">
                <span className="text-charcoal font-bold text-sm">5 Years Experience</span>
              </div>
              <div className="bg-white px-4 py-2 shadow-md">
                <span className="text-charcoal font-bold text-sm">1,200+ Jobs Done</span>
              </div>
            </div>
          </div>

          {/* Lead Form */}
          <div className="lg:col-span-5 bg-white p-8 shadow-2xl border-t-8 border-primary">
            <h3 className="text-2xl font-bold text-gray-900 mb-2 font-heading uppercase">Get In Touch</h3>
            <p className="text-gray-500 mb-6 text-sm">Fill out the form for a quick response.</p>

            <form className="space-y-4" action="#contact">
              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Project Type</label>
                <select className="w-full px-4 py-3 bg-gray-50 border border-gray-300 text-gray-900 focus:border-primary focus:ring-1 focus:ring-primary outline-none font-medium">
                  <option>Window Replacement</option>
                  <option>Front Entry Door</option>
                  <option>Patio Door</option>
                  <option>Entire Home</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Name</label>
                   <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-300 text-gray-900 focus:border-primary outline-none" placeholder="Name" />
                </div>
                <div>
                   <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Phone</label>
                   <input type="tel" className="w-full px-4 py-3 bg-gray-50 border border-gray-300 text-gray-900 focus:border-primary outline-none" placeholder="Phone" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Email</label>
                <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-300 text-gray-900 focus:border-primary outline-none" placeholder="email@address.com" />
              </div>

              <button className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 uppercase tracking-wider transition-all mt-2 text-lg shadow-md">
                Send Message
              </button>

              <p className="text-xs text-gray-400 text-center mt-3">
                Your information is safe. No spam.
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
