"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, Phone } from 'lucide-react';
import { phoneNumber } from '@/lib/data';

export default function ContactForm() {
  const [status, setStatus] = useState<null | 'success' | 'error'>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('success');
  };

  return (
    <section id="contact" className="py-24 bg-grey-light relative">
      {/* Decorative background element */}
      <div className="absolute top-0 left-0 w-full h-64 bg-charcoal" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-white mb-4"
          >
            Get In Touch
          </motion.h2>
          <motion.p
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             className="text-gray-400 text-lg"
          >
            Expert advice. Professional service. Local team.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-8 md:p-12 shadow-2xl border-t-8 border-primary"
        >
          {status === 'success' ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-green-100 flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={40} className="text-green-600" />
              </div>
              <h3 className="text-3xl font-bold text-charcoal mb-4">Message Sent</h3>
              <p className="text-gray-500 mb-8">We'll be in touch with you shortly.</p>
              <button
                onClick={() => setStatus(null)}
                className="text-primary font-bold hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-bold text-charcoal uppercase tracking-wider mb-3">Name</label>
                  <input type="text" required className="w-full bg-grey-light border-b-2 border-gray-200 p-4 focus:border-primary focus:bg-white outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-charcoal uppercase tracking-wider mb-3">Phone</label>
                  <input type="tel" required className="w-full bg-grey-light border-b-2 border-gray-200 p-4 focus:border-primary focus:bg-white outline-none transition-colors" placeholder="(555) 000-0000" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-charcoal uppercase tracking-wider mb-3">Email</label>
                <input type="email" required className="w-full bg-grey-light border-b-2 border-gray-200 p-4 focus:border-primary focus:bg-white outline-none transition-colors" placeholder="john@example.com" />
              </div>

              <div>
                <label className="block text-sm font-bold text-charcoal uppercase tracking-wider mb-3">Tell Us About Your Project</label>
                <textarea rows={4} className="w-full bg-grey-light border-b-2 border-gray-200 p-4 focus:border-primary focus:bg-white outline-none transition-colors resize-none" placeholder="Windows, doors, or both? Any specific requirements..." />
              </div>

              <div className="flex flex-col md:flex-row items-center gap-6 pt-4">
                <button type="submit" className="w-full md:w-auto px-10 py-4 bg-primary text-white font-bold uppercase tracking-widest hover:bg-primary-dark transition-colors shadow-lg">
                  Send Message
                </button>
                <div className="hidden md:block w-px h-10 bg-gray-200" />
                <a href={`tel:${phoneNumber.replace(/[^0-9]/g, '')}`} className="flex items-center gap-2 text-charcoal font-bold hover:text-primary transition-colors">
                  <Phone size={20} />
                  Or call us: {phoneNumber}
                </a>
              </div>
            </form>
          )}
        </motion.div>

      </div>
    </section>
  );
}
