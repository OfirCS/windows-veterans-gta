"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, X } from 'lucide-react';

const services = [
  {
    id: 1,
    title: 'Custom Vinyl Windows',
    description: 'Engineered for Ontario winters with maximum thermal efficiency.',
    fullDescription: 'Our premium vinyl windows are designed specifically for the Canadian climate. They feature multi-chambered frames for superior insulation, fusion-welded corners for durability, and advanced weatherstripping to block drafts. Whether you need casement, sliding, awning, or bay windows, every unit is custom-made to fit your home perfectly.',
    features: ['Triple-Pane Glass Options', 'Energy Star Certified', 'Low-E & Argon Gas', 'Lifetime Warranty', 'Easy-Clean Tilt Latches'],
    image: '/images/services/modern-windows-1.jpg',
    category: 'WINDOWS'
  },
  {
    id: 2,
    title: 'Executive Entry Doors',
    description: 'High-security systems that combine curb appeal with protection.',
    fullDescription: 'Make a statement with our executive entry doors. Constructed from heavy-gauge steel or textured fiberglass, these doors offer the look of real wood without the maintenance. They come equipped with reinforced strike plates, ball-bearing hinges, and high-security multipoint locking systems to keep your family safe.',
    features: ['Fiberglass & Steel Options', 'Multi-Point Locking System', 'Decorative Glass Inserts', 'Rot-Resistant Frames', 'Custom Colors & Stains'],
    image: '/images/services/entry-doors-1.jpg',
    category: 'DOORS'
  },
  {
    id: 3,
    title: 'Patio & Sliding Doors',
    description: 'Seamless indoor-outdoor living with precision engineering.',
    fullDescription: 'Connect your indoor and outdoor spaces with our smooth-gliding patio doors. Engineered for heavy traffic, they feature oversized wheels for effortless operation and tempered safety glass. Our "Garden Door" options provide a classic French door look with the functionality of a slider.',
    features: ['Precision Ball-Bearing Rollers', 'Heavy-Duty Sliding Screens', 'Steel-Reinforced Sashes', 'Foot-Lock Security Bolt', 'Internal Blinds Available'],
    image: '/images/services/patio-doors-1.jpg',
    category: 'DOORS'
  },
  {
    id: 4,
    title: 'Commercial Solutions',
    description: 'Heavy-duty glazing and framing for retail and office spaces.',
    fullDescription: 'We provide complete glazing solutions for storefronts, offices, and commercial properties. From aluminum entrance systems to curtain walls, our products are built to withstand high traffic and harsh weather while maintaining a modern, professional appearance.',
    features: ['Aluminum Storefront Framing', 'Safety & Tempered Glass', 'Automatic Door Operators', 'Thermally Broken Frames', '24/7 Emergency Repair'],
    image: '/images/services/modern-windows-2.jpg',
    category: 'COMMERCIAL'
  },
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

  return (
    <section id="services" className="py-24 bg-[#0a0a0a] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-primary font-bold tracking-widest text-xs uppercase mb-4"
            >
              Mastered Craftsmanship
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight"
            >
              Our Core <span className="text-primary">Services</span>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-500 font-medium max-w-xs text-sm leading-relaxed border-l border-white/10 pl-6 hidden md:block"
          >
            Delivering high-performance window and door solutions across the Greater Toronto Area since 2005.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              onClick={() => setSelectedService(service)}
              className="group bg-[#111] border border-white/5 hover:border-primary/40 transition-all duration-500 flex flex-col h-full cursor-pointer relative"
            >
              {/* Simple Minimal Image Section */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
              </div>

              {/* Information Section */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="mb-4">
                  <span className="text-[10px] font-black text-primary tracking-widest uppercase mb-2 block">
                    {service.category}
                  </span>
                  <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors leading-tight">
                    {service.title}
                  </h3>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed mb-6 font-medium line-clamp-2">
                  {service.description}
                </p>

                <div className="pt-4 border-t border-white/5 mt-auto">
                  <span className="inline-flex items-center gap-2 text-white font-black uppercase tracking-widest text-[10px] group-hover:text-primary transition-all">
                    View Details <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1a1a1a] w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col md:flex-row relative"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white hover:bg-primary hover:text-black rounded-full transition-colors"
              >
                <X size={20} />
              </button>

              {/* Modal Image */}
              <div className="w-full md:w-1/2 h-64 md:h-auto relative">
                <img 
                  src={selectedService.image} 
                  alt={selectedService.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent md:bg-gradient-to-r" />
              </div>

              {/* Modal Content */}
              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col">
                <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2">
                  {selectedService.category}
                </span>
                <h3 className="text-3xl md:text-4xl font-black text-white mb-6 leading-tight">
                  {selectedService.title}
                </h3>
                
                <p className="text-gray-300 leading-relaxed mb-8 font-light text-sm md:text-base">
                  {selectedService.fullDescription}
                </p>

                <div className="space-y-3 mb-10">
                  <h4 className="text-white font-bold uppercase tracking-wide text-xs border-b border-white/10 pb-2 mb-4">Key Features</h4>
                  {selectedService.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3 text-sm text-gray-400">
                      <Check size={16} className="text-primary mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <a 
                  href="#contact" 
                  onClick={() => setSelectedService(null)}
                  className="mt-auto w-full bg-primary hover:bg-yellow-600 text-black font-bold py-4 rounded text-center uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                >
                  Get A Quote For This <ArrowRight size={18} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
