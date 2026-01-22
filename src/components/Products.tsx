"use client";

import { motion } from 'framer-motion';

const gallery = [
  { src: "/images/services/window-installation-1.jpg", span: "col-span-1 row-span-1" },
  { src: "/images/services/door-installation-1.jpg", span: "col-span-1 row-span-2" },
  { src: "/images/services/modern-windows-1.jpg", span: "col-span-2 row-span-1" },
  { src: "/images/services/patio-doors-1.jpg", span: "col-span-1 row-span-1" },
  { src: "/images/services/entry-doors-1.jpg", span: "col-span-1 row-span-1" },
  { src: "/images/services/modern-windows-2.jpg", span: "col-span-1 row-span-1" },
  { src: "/images/services/residential-1.jpg", span: "col-span-2 row-span-2" },
  { src: "/images/services/door-installation-2.jpg", span: "col-span-1 row-span-1" },
  { src: "/images/hero/commercial-windows-1.jpg", span: "col-span-1 row-span-1" },
  { src: "/images/services/doors-1.jpg", span: "col-span-1 row-span-1" },
];

export default function Products() {
  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-[1920px] mx-auto px-4">

        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-charcoal uppercase tracking-tighter mb-4"
          >
            Recent Projects
          </motion.h2>
          <p className="text-gray-500 mt-4 uppercase tracking-widest text-base font-bold">
            Real installations. Real homes. Real quality.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-1 md:gap-2 auto-rows-[200px] md:auto-rows-[300px]">
          {gallery.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className={`relative group overflow-hidden bg-gray-100 ${item.span}`}
            >
              <img
                src={item.src}
                alt={`Window and Door Installation Project ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale-[10%] group-hover:grayscale-0"
              />
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <a href="#contact" className="inline-block border-b-4 border-primary text-charcoal font-black text-xl uppercase tracking-widest hover:text-primary transition-colors pb-2">
            See More Work
          </a>
        </div>

      </div>
    </section>
  );
}
