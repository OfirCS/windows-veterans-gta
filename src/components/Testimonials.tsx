"use client";

import { Quote } from 'lucide-react';

const testimonials = [
  { name: 'Sarah M.', location: 'Toronto', text: 'Great service. Our new windows have made a big difference in energy bills.' },
  { name: 'Michael C.', location: 'Mississauga', text: 'Professional installation. On time and clean work. Highly recommend.' },
  { name: 'Jennifer L.', location: 'North York', text: 'Reliable and honest. They\'ve done multiple projects for us.' },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-charcoal">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-gold font-medium mb-2 tracking-wide">TESTIMONIALS</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-white">What Our Customers Say</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white p-8">
              <Quote size={40} className="text-gold mb-4" fill="#b8860b" />
              <p className="text-grey leading-relaxed mb-6 text-lg">{t.text}</p>
              <div className="flex items-center gap-3 pt-4 border-t border-neutral-200">
                <div className="w-12 h-12 bg-gold flex items-center justify-center text-white text-xl font-semibold">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-charcoal">{t.name}</p>
                  <p className="text-gold text-sm">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
