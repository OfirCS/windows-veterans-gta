"use client";

import { Phone } from 'lucide-react';
import { phoneNumber } from '@/lib/data';

export default function FloatingContact() {
  const phoneHref = `tel:${phoneNumber.replace(/[^0-9]/g, '')}`;

  return (
    <a href={phoneHref} className="fixed bottom-6 right-6 z-50 md:hidden bg-gold text-white p-4 shadow-lg">
      <Phone size={24} />
    </a>
  );
}
