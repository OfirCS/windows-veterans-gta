import Link from "next/link";
import { locationData, serviceAreas } from "@/lib/data";
import { Metadata } from "next";
import { MapPin, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Service Areas | Windows Veterans GTA",
  description: "We serve the entire Greater Toronto Area. Find your local window and door experts in Vaughan, Brampton, Mississauga, and more.",
};

export default function LocationsIndex() {
  return (
    <main>
      {/* Hero */}
      <section className="relative py-24 bg-charcoal text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/services/modern-windows-1.jpg"
            alt="GTA Service Areas"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Where We Work</p>
          <h1 className="text-4xl md:text-6xl font-black mb-6">
            Our Service Areas
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Windows Veterans GTA proudly serves homeowners across Toronto and the surrounding regions.
            Select your city to learn more about our local services.
          </p>
        </div>
      </section>

      {/* Location Cards */}
      <section className="py-20 bg-grey-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(locationData).map(([slug, data]) => (
              <Link
                key={slug}
                href={`/locations/${slug}`}
                className="group block bg-white p-8 hover:bg-charcoal hover:text-white transition-all duration-300 shadow-sm hover:shadow-xl border-l-4 border-primary"
              >
                <div className="flex items-start gap-4">
                  <MapPin className="text-primary mt-1" size={24} />
                  <div>
                    <h2 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                    </h2>
                    <p className="text-gray-600 group-hover:text-gray-300 text-sm leading-relaxed mb-4">
                      {data.desc}
                    </p>
                    <span className="inline-flex items-center gap-2 font-bold text-sm text-primary uppercase tracking-wider">
                      Learn More <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-charcoal text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h3 className="text-2xl font-bold mb-4">Don't see your city?</h3>
          <p className="text-gray-400 mb-8">
            We likely still serve your area. We cover the entire Greater Toronto Area and beyond.
          </p>
          <a href="/#contact" className="inline-block bg-primary hover:bg-primary-dark text-white px-8 py-4 font-bold transition-all uppercase tracking-widest">
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
}
