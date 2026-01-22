"use client";

import { useState } from 'react';

const faqs = [
  {
    q: 'What types of windows do you install in Toronto?',
    a: 'We install a wide variety of window styles including casement windows, double-hung windows, sliding windows, bay windows, bow windows, awning windows, and picture windows. All our windows are designed for Ontario\'s climate with options for triple-pane glass and Low-E coatings.'
  },
  {
    q: 'What is the best window type for Canadian winters?',
    a: 'For Canadian winters, we recommend vinyl windows with triple-pane glass, Low-E coatings, and argon gas fills. These features provide superior insulation against cold temperatures. Casement windows also offer excellent sealing against drafts due to their compression seal design.'
  },
  {
    q: 'How do I know if my windows need to be replaced?',
    a: 'Signs that indicate window replacement include: drafts near windows, condensation between glass panes, difficulty opening or closing windows, visible damage or decay to frames, increased energy bills, and outside noise entering your home. If your windows are over 15-20 years old, they may no longer meet current energy efficiency standards.'
  },
  {
    q: 'What is the difference between vinyl and fiberglass windows?',
    a: 'Vinyl windows are made from PVC plastic, offering excellent insulation and low maintenance. Fiberglass windows are stronger, more durable, and can be painted to match your home. Both are excellent choices for Ontario homes. Vinyl is more common for residential installations while fiberglass is often chosen for its strength and longevity.'
  },
  {
    q: 'How long does window installation typically take?',
    a: 'Most residential window installations are completed in one day for standard projects involving up to 10-12 windows. Larger projects or full-home window replacements may take 2-3 days. We work efficiently to minimize disruption to your daily routine.'
  },
  {
    q: 'What areas in the GTA do you service?',
    a: 'We provide window and door installation services throughout the Greater Toronto Area including Toronto, North York, Scarborough, Etobicoke, Vaughan, Markham, Richmond Hill, Mississauga, Brampton, Oakville, and surrounding communities.'
  },
  {
    q: 'What types of entry doors do you install?',
    a: 'We install fiberglass entry doors, steel entry doors, and wood entry doors. Fiberglass doors offer excellent durability and can mimic the look of real wood. Steel doors provide superior security. We also install doors with decorative glass inserts, sidelites, and transoms.'
  },
  {
    q: 'What is the difference between sliding and French patio doors?',
    a: 'Sliding patio doors operate on a track and are ideal for spaces where you don\'t want a door swinging into the room. French patio doors swing open and provide a more traditional look with wider opening access. Both styles are available with energy-efficient glass and multi-point locking systems.'
  },
  {
    q: 'Are your windows ENERGY STAR certified?',
    a: 'Yes, we offer ENERGY STAR certified windows that meet or exceed Natural Resources Canada requirements for the Canadian climate zone. ENERGY STAR windows help reduce heat loss in winter and heat gain in summer, potentially lowering your energy consumption.'
  },
  {
    q: 'What is Low-E glass and why is it important?',
    a: 'Low-E (low emissivity) glass has a microscopic coating that reflects heat while allowing light to pass through. In winter, it helps keep heat inside your home. In summer, it reflects heat away. Low-E coatings can significantly improve your window\'s insulation performance.'
  },
  {
    q: 'What is argon gas fill in windows?',
    a: 'Argon is an odorless, colorless gas that is denser than air. When sealed between window panes, it provides better insulation than regular air, reducing heat transfer and improving energy efficiency. It\'s commonly used in double and triple-pane windows.'
  },
  {
    q: 'Do I need a permit for window replacement in Toronto?',
    a: 'In most cases, replacing windows with the same size and type does not require a permit in Toronto. However, if you\'re changing the window size, adding new windows, or making structural changes, a permit may be required. We can advise you during the consultation process.'
  },
  {
    q: 'Can you replace windows in a condo or high-rise building?',
    a: 'Yes, we specialize in condo window replacement throughout Toronto and the GTA. We work with condo boards and property managers to ensure all building requirements are met. We have experience with high-rise installations and understand the unique requirements involved.'
  },
  {
    q: 'What should I do to prepare for window installation?',
    a: 'Before installation day, we recommend clearing the area around your windows, removing curtains and blinds, moving furniture away from windows, and ensuring clear access to work areas. Our team will protect your floors and clean up after installation.'
  },
  {
    q: 'How do triple-pane windows compare to double-pane?',
    a: 'Triple-pane windows have three layers of glass with two insulating air spaces, offering better thermal performance than double-pane windows. They provide superior sound insulation and energy efficiency, making them ideal for Ontario\'s extreme temperature variations.'
  },
  {
    q: 'What causes condensation on windows?',
    a: 'Condensation on the inside of windows typically indicates high indoor humidity. Condensation between glass panes indicates seal failure and the window may need replacement. We can assess your windows and recommend solutions during a consultation.'
  },
  {
    q: 'Can window replacement help reduce outside noise?',
    a: 'Yes, new windows with double or triple-pane glass can significantly reduce outside noise. The insulating air spaces between glass panes help dampen sound transmission. This is particularly beneficial for homes near busy streets or airports.'
  },
  {
    q: 'What is the best door material for Toronto weather?',
    a: 'Fiberglass doors are excellent for Toronto\'s climate as they resist warping, cracking, and rotting from temperature changes and moisture. Steel doors offer superior security and durability. Both materials provide good insulation when properly installed with weatherstripping.'
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-grey-light">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-primary font-bold mb-2 tracking-widest uppercase text-sm">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-black text-charcoal">Frequently Asked Questions</h2>
          <p className="text-gray-500 mt-4">Common questions about window and door installation in Toronto and the GTA.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white border-l-4 border-primary shadow-sm">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex justify-between items-center p-5 text-left font-semibold text-charcoal hover:text-primary transition-colors"
              >
                <span className="pr-4">{faq.q}</span>
                <span className="text-primary text-2xl flex-shrink-0">{open === i ? '−' : '+'}</span>
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-gray-600 leading-relaxed">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
