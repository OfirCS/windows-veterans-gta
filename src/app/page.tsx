import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Products from "@/components/Products";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import ContactForm from "@/components/ContactForm";

// FAQ Schema for main page - matches FAQ component
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What types of windows do you install in Toronto?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We install a wide variety of window styles including casement windows, double-hung windows, sliding windows, bay windows, bow windows, awning windows, and picture windows. All our windows are designed for Ontario's climate with options for triple-pane glass and Low-E coatings."
      }
    },
    {
      "@type": "Question",
      name: "What is the best window type for Canadian winters?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For Canadian winters, we recommend vinyl windows with triple-pane glass, Low-E coatings, and argon gas fills. These features provide superior insulation against cold temperatures. Casement windows also offer excellent sealing against drafts due to their compression seal design."
      }
    },
    {
      "@type": "Question",
      name: "How do I know if my windows need to be replaced?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Signs that indicate window replacement include: drafts near windows, condensation between glass panes, difficulty opening or closing windows, visible damage or decay to frames, increased energy bills, and outside noise entering your home."
      }
    },
    {
      "@type": "Question",
      name: "What areas in the GTA do you service?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We provide window and door installation services throughout the Greater Toronto Area including Toronto, North York, Scarborough, Etobicoke, Vaughan, Markham, Richmond Hill, Mississauga, Brampton, Oakville, and surrounding communities."
      }
    },
    {
      "@type": "Question",
      name: "How long does window installation typically take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most residential window installations are completed in one day for standard projects involving up to 10-12 windows. Larger projects or full-home window replacements may take 2-3 days."
      }
    },
    {
      "@type": "Question",
      name: "What is the difference between vinyl and fiberglass windows?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Vinyl windows are made from PVC plastic, offering excellent insulation and low maintenance. Fiberglass windows are stronger, more durable, and can be painted to match your home. Both are excellent choices for Ontario homes."
      }
    },
    {
      "@type": "Question",
      name: "Are your windows ENERGY STAR certified?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, we offer ENERGY STAR certified windows that meet or exceed Natural Resources Canada requirements for the Canadian climate zone."
      }
    },
    {
      "@type": "Question",
      name: "Can you replace windows in a condo or high-rise building?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, we specialize in condo window replacement throughout Toronto and the GTA. We work with condo boards and property managers to ensure all building requirements are met."
      }
    },
    {
      "@type": "Question",
      name: "What is Low-E glass and why is it important?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Low-E (low emissivity) glass has a microscopic coating that reflects heat while allowing light to pass through. In winter, it helps keep heat inside your home. In summer, it reflects heat away."
      }
    },
    {
      "@type": "Question",
      name: "Do I need a permit for window replacement in Toronto?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In most cases, replacing windows with the same size and type does not require a permit in Toronto. However, if you're changing the window size, adding new windows, or making structural changes, a permit may be required."
      }
    }
  ]
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <Hero />
      <Services />
      <Products />
      <About />
      <Testimonials />
      <FAQ />
      <ContactForm />
    </>
  );
}
