import { notFound } from "next/navigation";
import { locationData, phoneNumber, companyName } from "@/lib/data";
import ContactForm from "@/components/ContactForm";
import { Metadata } from "next";
import { Phone, CheckCircle, MapPin, ChevronDown } from "lucide-react";

export async function generateStaticParams() {
  return Object.keys(locationData).map((city) => ({
    city: city,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const data = locationData[city.toLowerCase()];

  if (!data) {
    return { title: "Location Not Found" };
  }

  const cityName = city.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

  return {
    title: `${data.title} | ${companyName}`,
    description: data.desc,
    keywords: `window replacement ${cityName}, door installation ${cityName}, vinyl windows ${cityName}, entry doors ${cityName}, patio doors ${cityName}, window installers ${cityName}, ${cityName} window company`,
  };
}

export default async function LocationPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const data = locationData[city.toLowerCase()];

  if (!data) {
    notFound();
  }

  const cityName = city.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  const phoneHref = `tel:${phoneNumber.replace(/[^0-9]/g, '')}`;

  return (
    <main>
      {/* Hero Section */}
      <section className="relative py-28 bg-charcoal text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/services/doors-1.jpg"
            alt={`Window and door installation in ${cityName}`}
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-charcoal" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <p className="text-primary font-bold uppercase tracking-widest text-sm mb-4">
            Serving {cityName} & Surrounding Areas
          </p>
          <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
            {data.title}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
            {data.desc}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href={phoneHref} className="bg-primary hover:bg-primary-dark text-white px-8 py-4 font-bold uppercase tracking-widest transition-all inline-flex items-center justify-center gap-2">
              <Phone size={20} /> Call Now: {phoneNumber}
            </a>
            <a href="#contact" className="bg-white hover:bg-gray-100 text-charcoal px-8 py-4 font-bold uppercase tracking-widest transition-all">
              Get a Consultation
            </a>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-black text-charcoal mb-8">
            Professional Window & Door Services in {cityName}
          </h2>

          <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
            {data.content.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="mb-6">{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-grey-light">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-black text-charcoal mb-4 text-center">
            Our {cityName} Window & Door Services
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            We provide comprehensive window replacement and door installation services for {cityName} homeowners.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.services.map((service) => (
              <div key={service} className="flex items-center gap-3 bg-white p-4 border-l-4 border-primary">
                <CheckCircle className="text-primary flex-shrink-0" size={20} />
                <span className="font-semibold text-charcoal">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Neighborhoods Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-black text-charcoal mb-4 text-center">
            {cityName} Neighborhoods We Serve
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Our {cityName} window and door installation team serves homeowners throughout these communities and surrounding areas.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {data.neighborhoods.map((neighborhood) => (
              <div key={neighborhood} className="flex items-center gap-2 bg-grey-light px-4 py-2 rounded-full">
                <MapPin className="text-primary" size={16} />
                <span className="font-medium text-charcoal">{neighborhood}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">Don't see your {cityName} neighborhood listed?</p>
            <p className="text-charcoal font-semibold">We likely serve your area! Contact us to confirm service availability.</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-charcoal text-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-black mb-12 text-center">
            Why {cityName} Homeowners Choose Us
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-black">20+</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Years Experience</h3>
              <p className="text-gray-400 text-sm">Serving {cityName} and the GTA with professional window and door installation.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-black">Local</span>
              </div>
              <h3 className="font-bold text-lg mb-2">{cityName} Team</h3>
              <p className="text-gray-400 text-sm">Our installers know {cityName} homes and neighborhoods.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary mx-auto mb-4 flex items-center justify-center">
                <span className="text-xl font-black">ENERGY<br/>STAR</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Certified Products</h3>
              <p className="text-gray-400 text-sm">All windows meet ENERGY STAR requirements for Ontario's climate.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-black">Pro</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Expert Installation</h3>
              <p className="text-gray-400 text-sm">Licensed, insured, and experienced window and door installers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-grey-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-black text-charcoal mb-4 text-center">
            Frequently Asked Questions About Window & Door Services in {cityName}
          </h2>
          <p className="text-gray-600 text-center mb-12">
            Common questions from {cityName} homeowners about our window replacement and door installation services.
          </p>

          <div className="space-y-4">
            {data.faqs.map((faq, idx) => (
              <div key={idx} className="bg-white border-l-4 border-primary">
                <div className="p-6">
                  <h3 className="font-bold text-charcoal text-lg mb-3">{faq.q}</h3>
                  <p className="text-gray-600">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional SEO Content */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-black text-charcoal mb-8">
            About Window Replacement in {cityName}
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-bold text-charcoal mb-4">Energy-Efficient Windows for {cityName} Homes</h3>
              <p className="text-gray-600 mb-4">
                {cityName} homeowners face Ontario's demanding climate with cold winters and warm summers. Our vinyl window replacements feature triple-pane glass options, Low-E coatings, and argon gas fills that help maintain comfortable indoor temperatures year-round while reducing energy costs.
              </p>
              <p className="text-gray-600">
                Whether you live in a newer {cityName} home or an established property, we provide window solutions designed for maximum energy efficiency and long-term durability.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-charcoal mb-4">Door Installation Services in {cityName}</h3>
              <p className="text-gray-600 mb-4">
                Upgrade your {cityName} home's entrance with our professional door installation services. We install entry doors, patio doors, French doors, and sliding glass doors using premium materials including fiberglass, steel, and wood options.
              </p>
              <p className="text-gray-600">
                Our {cityName} door installers ensure proper fitting, weatherproofing, and security for every installation. Enhance your home's curb appeal and security with a new entry door or improve indoor-outdoor living with sliding patio doors.
              </p>
            </div>
          </div>

          <div className="mt-12">
            <h3 className="text-xl font-bold text-charcoal mb-4">Window Types Available in {cityName}</h3>
            <p className="text-gray-600 mb-6">
              We offer a complete selection of window styles for {cityName} homes:
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-grey-light p-4">
                <h4 className="font-bold text-charcoal mb-2">Casement Windows</h4>
                <p className="text-gray-600 text-sm">Side-hinged windows that open outward for maximum ventilation and easy cleaning.</p>
              </div>
              <div className="bg-grey-light p-4">
                <h4 className="font-bold text-charcoal mb-2">Bay & Bow Windows</h4>
                <p className="text-gray-600 text-sm">Projecting windows that add space, light, and architectural interest to your {cityName} home.</p>
              </div>
              <div className="bg-grey-light p-4">
                <h4 className="font-bold text-charcoal mb-2">Sliding Windows</h4>
                <p className="text-gray-600 text-sm">Horizontal sliding windows ideal for wide openings and easy operation.</p>
              </div>
              <div className="bg-grey-light p-4">
                <h4 className="font-bold text-charcoal mb-2">Picture Windows</h4>
                <p className="text-gray-600 text-sm">Fixed windows that maximize natural light and views while providing excellent insulation.</p>
              </div>
              <div className="bg-grey-light p-4">
                <h4 className="font-bold text-charcoal mb-2">Awning Windows</h4>
                <p className="text-gray-600 text-sm">Top-hinged windows that open outward, allowing ventilation even during light rain.</p>
              </div>
              <div className="bg-grey-light p-4">
                <h4 className="font-bold text-charcoal mb-2">Double-Hung Windows</h4>
                <p className="text-gray-600 text-sm">Classic vertical sliding windows with both sashes operable for versatile ventilation.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-white mb-4">
            Ready to Upgrade Your {cityName} Home's Windows or Doors?
          </h2>
          <p className="text-white/90 mb-8 text-lg">
            Contact our {cityName} team today for a professional consultation. We'll assess your needs and provide expert recommendations for your window and door project.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href={phoneHref} className="bg-white hover:bg-gray-100 text-charcoal px-8 py-4 font-bold uppercase tracking-widest transition-all inline-flex items-center justify-center gap-2">
              <Phone size={20} /> {phoneNumber}
            </a>
            <a href="#contact" className="bg-charcoal hover:bg-black text-white px-8 py-4 font-bold uppercase tracking-widest transition-all">
              Request Consultation
            </a>
          </div>
        </div>
      </section>

      <ContactForm />
    </main>
  );
}
