"use client";

import { Phone, Check } from 'lucide-react';
import { phoneNumber } from '@/lib/data';

const features = ['Licensed & Insured', 'Lifetime Warranty', 'Free Estimates', 'Factory-Direct Pricing', 'ENERGY STAR Certified'];

const stats = [
  { value: '20+', label: 'Years Experience' },
  { value: '10k+', label: 'Customers' },
  { value: '50k+', label: 'Windows Installed' },
  { value: '100%', label: 'Satisfaction' },
];

export default function About() {
  const phoneHref = `tel:${phoneNumber.replace(/[^0-9]/g, '')}`;

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-gold font-medium mb-2 tracking-wide">ABOUT US</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-charcoal mb-6">Why Choose Us</h2>
            <p className="text-grey leading-relaxed mb-8">
              With over 20 years of experience serving Toronto and the GTA, we provide quality window and door installation at fair prices. Family-owned and operated, we treat every project with care.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {features.map((item) => (
                <div key={item} className="flex items-center gap-2 text-charcoal">
                  <Check size={16} className="text-gold" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>

            <a href={phoneHref} className="inline-flex items-center gap-2 bg-charcoal hover:bg-gold text-white px-6 py-3 font-medium transition-colors">
              <Phone size={18} />
              Call {phoneNumber}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-grey-bg p-8 text-center">
                <p className="text-4xl font-semibold text-gold mb-2">{stat.value}</p>
                <p className="text-grey text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
