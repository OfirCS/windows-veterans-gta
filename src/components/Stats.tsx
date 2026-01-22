"use client";

import { motion } from 'framer-motion';

const stats = [
  { value: "8+", label: "Years in Business" },
  { value: "500+", label: "Installations Completed" },
  { value: "98%", label: "Client Referral Rate" },
  { value: "24/7", label: "Emergency Support" },
];

export default function Stats() {
  return (
    <section className="bg-primary py-12 border-t border-b border-primary-dark">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-black/10">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="px-4"
            >
              <p className="text-4xl md:text-5xl font-black text-white font-heading mb-1 tracking-tight">
                {stat.value}
              </p>
              <p className="text-black font-bold uppercase tracking-widest text-xs md:text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
