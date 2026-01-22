export const companyName = "Windows Veterans GTA";
export const phoneNumber = "(647) 555-9876";
export const emailAddress = "info@windowsveteransgta.com";
export const address = "Toronto, ON";

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/#products" },
  { name: "Services", href: "/#services" },
  { name: "Locations", href: "/locations" },
  { name: "Contact", href: "/#contact" },
];

export const serviceAreas = [
  "Toronto", "Vaughan", "Brampton", "Mississauga",
  "North York", "Richmond Hill", "Markham", "Scarborough",
  "Etobicoke", "Oakville", "Aurora", "Newmarket"
];

export const locationData: Record<string, {
  title: string;
  desc: string;
  content: string;
  neighborhoods: string[];
  services: string[];
  faqs: { q: string; a: string }[];
}> = {
  toronto: {
    title: "Toronto Window & Door Replacement",
    desc: "Professional window installation and door replacement services throughout Toronto. Serving downtown condos, heritage homes, and modern residences.",
    neighborhoods: ["Downtown Toronto", "Midtown", "East York", "The Beaches", "Leslieville", "Riverdale", "High Park", "The Junction", "Roncesvalles", "Liberty Village", "King West", "Queen West", "Yorkville", "Forest Hill", "Rosedale"],
    services: ["Vinyl Window Replacement", "Casement Window Installation", "Bay Window Installation", "Bow Window Replacement", "Picture Window Installation", "Awning Windows", "Entry Door Replacement", "Front Door Installation", "Fiberglass Door Installation", "Steel Door Replacement", "Sliding Patio Doors", "French Door Installation", "Garden Door Installation"],
    content: `Looking for professional window replacement in Toronto? Windows Veterans GTA is your trusted local window and door installation company serving homeowners across the Greater Toronto Area.

Our Toronto window replacement services include energy-efficient vinyl windows, casement windows, bay windows, bow windows, and picture windows. We specialize in both residential window installation for Toronto homes and condo window replacement for high-rise buildings throughout downtown Toronto.

Toronto homeowners choose us for entry door replacement, front door installation, and patio door services. Whether you need a new fiberglass entry door, steel security door, or sliding glass patio door, our experienced Toronto installers deliver quality workmanship.

We understand Toronto's unique climate challenges. Our windows feature triple-pane glass, Low-E coatings, and argon gas fills to maximize energy efficiency during harsh Ontario winters and hot summers. All our window and door products are ENERGY STAR certified for the Canadian climate zone.

Our Toronto window installation team serves all neighborhoods including downtown condos, Victorian homes in The Annex, semi-detached houses in East York, and modern builds in Liberty Village. We handle everything from single window replacements to full-home window and door upgrades.`,
    faqs: [
      { q: "How much does window replacement cost in Toronto?", a: "Window replacement costs in Toronto vary based on window type, size, and installation complexity. Contact us for a personalized consultation for your Toronto home." },
      { q: "Do you replace windows in Toronto condos?", a: "Yes, we specialize in condo window replacement throughout downtown Toronto and the GTA. We work with condo boards and property managers." },
      { q: "How long does window installation take in Toronto?", a: "Most Toronto window installations are completed in one day. Larger projects or full-home replacements may take 2-3 days." }
    ]
  },
  vaughan: {
    title: "Vaughan Window & Door Installation",
    desc: "Expert window replacement and door installation in Vaughan. Serving Woodbridge, Maple, Kleinburg, Thornhill, and all Vaughan communities.",
    neighborhoods: ["Woodbridge", "Maple", "Kleinburg", "Thornhill", "Concord", "Vellore", "Patterson", "Sonoma Heights", "Weston Downs", "Carrville", "Brownridge"],
    services: ["Vinyl Window Replacement", "Casement Windows", "Picture Windows", "Bay Windows", "Entry Door Installation", "Front Door Replacement", "Patio Door Installation", "French Doors", "Sliding Glass Doors", "Storm Doors"],
    content: `Vaughan homeowners trust Windows Veterans GTA for professional window replacement and door installation services. We've been serving the Vaughan community with quality window and door solutions for residential properties throughout Woodbridge, Maple, Kleinburg, and Thornhill.

Our Vaughan window services include vinyl window replacement, casement window installation, bay window installation, and picture window replacement. We work with all home styles common in Vaughan, from newer builds in Vellore to established homes in Woodbridge and custom estates in Kleinburg.

Looking for door installation in Vaughan? We offer front entry door replacement, patio door installation, French door installation, and sliding glass door services. Our Vaughan door installers work with fiberglass, steel, and wood door options to match your home's style.

Vaughan's climate demands high-performance windows and doors. Our products feature advanced insulation, multi-point locking systems, and weather-resistant seals. We install ENERGY STAR certified windows designed specifically for Ontario's temperature extremes.

Whether you're upgrading windows in your Thornhill townhouse, replacing patio doors in your Maple home, or installing a new entry door for your Woodbridge residence, our Vaughan team delivers professional installation with attention to detail.

We serve all Vaughan neighborhoods including residential areas near Vaughan Mills, homes in the Sonoma Heights community, and properties throughout the Highway 7 corridor. Contact our Vaughan office for window and door consultation.`,
    faqs: [
      { q: "Do you serve all areas of Vaughan?", a: "Yes, we provide window and door services throughout Vaughan including Woodbridge, Maple, Kleinburg, Thornhill, Concord, and all surrounding areas." },
      { q: "What window brands do you install in Vaughan?", a: "We install premium vinyl windows from leading Canadian manufacturers, all backed by comprehensive warranties." },
      { q: "Can you replace windows in newer Vaughan homes?", a: "Absolutely. We work with all home ages in Vaughan, from brand new construction to established properties requiring window upgrades." }
    ]
  },
  brampton: {
    title: "Brampton Window & Door Services",
    desc: "Quality window replacement and door installation throughout Brampton. Professional service for Bramalea, Heart Lake, Springdale, and all Brampton areas.",
    neighborhoods: ["Bramalea", "Heart Lake", "Springdale", "Downtown Brampton", "Castlemore", "Gore Meadows", "Sandalwood", "Credit Valley", "Fletcher's Meadow", "Bram West", "Mount Pleasant"],
    services: ["Window Replacement", "Vinyl Windows", "Casement Windows", "Sliding Windows", "Bay Windows", "Entry Doors", "Patio Doors", "French Doors", "Sliding Doors", "Front Door Installation"],
    content: `Brampton residents depend on Windows Veterans GTA for reliable window replacement and door installation services. Our Brampton window installers bring years of experience to every project, from single window replacements to complete home window upgrades.

We offer comprehensive window services in Brampton including vinyl window replacement, casement window installation, sliding window replacement, and bay window installation. Our Brampton team works with homeowners in Bramalea, Heart Lake, Springdale, and throughout the city.

Brampton door installation services include entry door replacement, patio door installation, French door services, and sliding glass door installation. We install fiberglass entry doors, steel security doors, and premium patio door systems for Brampton homes.

Energy efficiency matters for Brampton homeowners facing Ontario's variable climate. Our window products feature triple-pane glass options, Low-E coatings, and superior insulation ratings. All installations meet or exceed Ontario Building Code requirements.

Our Brampton service area covers residential neighborhoods from Castlemore to Credit Valley, from Gore Meadows to Mount Pleasant. We understand the housing styles common in Brampton and provide window and door solutions that complement your home's architecture.

Whether you live in a newer Brampton subdivision or an established neighborhood, we deliver professional window and door installation with quality materials and expert workmanship. Contact our Brampton team for your window replacement consultation.`,
    faqs: [
      { q: "How do I get a window replacement quote in Brampton?", a: "Contact us to schedule a free consultation at your Brampton home. We'll assess your windows and provide detailed recommendations." },
      { q: "Do you offer financing for Brampton homeowners?", a: "We offer various options to help Brampton homeowners invest in quality windows and doors. Ask about current programs during your consultation." },
      { q: "What areas of Brampton do you service?", a: "We serve all of Brampton including Bramalea, Heart Lake, Springdale, Castlemore, and every neighborhood in between." }
    ]
  },
  "north-york": {
    title: "North York Window Replacement",
    desc: "Trusted window and door installation in North York. Serving Willowdale, Don Mills, Bayview Village, and all North York communities.",
    neighborhoods: ["Willowdale", "Don Mills", "Bayview Village", "York Mills", "Lawrence Park", "Newtonbrook", "Lansing", "Bathurst Manor", "Downsview", "Jane and Finch", "North York City Centre"],
    services: ["Vinyl Windows", "Casement Windows", "Awning Windows", "Picture Windows", "Bay Windows", "Entry Doors", "Steel Doors", "Fiberglass Doors", "Patio Doors", "Sliding Doors"],
    content: `North York homeowners trust Windows Veterans GTA for professional window replacement and door installation services. We serve residential properties throughout North York, from high-rise condos near North York City Centre to single-family homes in Willowdale and Don Mills.

Our North York window services include vinyl window replacement, casement window installation, awning window replacement, and bay window installation. We specialize in both house window replacement and condo window installation for North York buildings.

Looking for door installation in North York? We provide entry door replacement, front door installation, patio door services, and sliding glass door installation. Our North York door installers work with steel, fiberglass, and premium door materials.

North York's diverse housing stock requires experienced window professionals. We work with post-war bungalows in Downsview, split-level homes in Don Mills, luxury residences in Lawrence Park, and modern condos throughout the Yonge Street corridor.

Energy-efficient windows are essential for North York homes. Our products feature advanced thermal technology including triple-pane glass, warm-edge spacers, and insulated frames. All windows meet ENERGY STAR requirements for Ontario's climate.

We serve every North York neighborhood including Willowdale East and West, Bayview Village, York Mills, Newtonbrook, Lansing, and Bathurst Manor. Our North York team provides expert consultation, professional installation, and quality products for your window and door project.`,
    faqs: [
      { q: "Do you replace condo windows in North York?", a: "Yes, we specialize in condo window replacement throughout North York. We coordinate with building management and follow all condo requirements." },
      { q: "What types of entry doors do you install in North York?", a: "We install fiberglass entry doors, steel security doors, and premium door systems for North York homes." },
      { q: "How energy-efficient are your windows?", a: "All our windows are ENERGY STAR certified for the Canadian climate, featuring triple-pane options and advanced insulation technology." }
    ]
  },
  mississauga: {
    title: "Mississauga Window & Door Installation",
    desc: "Professional window replacement in Mississauga. Serving Port Credit, Streetsville, Erin Mills, and all Mississauga neighborhoods.",
    neighborhoods: ["Port Credit", "Streetsville", "Erin Mills", "Meadowvale", "Square One", "Cooksville", "Clarkson", "Lorne Park", "Mineola", "Erindale", "Churchill Meadows", "Lisgar"],
    services: ["Window Replacement", "Vinyl Windows", "Casement Windows", "Bay Windows", "Bow Windows", "Entry Doors", "Patio Doors", "French Doors", "Garden Doors", "Sliding Glass Doors"],
    content: `Mississauga homeowners choose Windows Veterans GTA for expert window replacement and door installation services. Our Mississauga window installers serve residential properties from the lakefront communities of Port Credit to the suburban neighborhoods of Meadowvale and Churchill Meadows.

We offer complete window services in Mississauga including vinyl window replacement, casement window installation, bay window replacement, and bow window installation. Whether you have a heritage home in Streetsville or a newer build in Erin Mills, we provide window solutions for your Mississauga property.

Mississauga door installation services include entry door replacement, front door installation, patio door services, French door installation, and sliding glass door replacement. We work with fiberglass, steel, and wood door options to suit your home's style and budget.

The Mississauga climate demands high-performance windows. Our products feature multi-pane glass, Low-E coatings, argon gas fills, and insulated frames for maximum energy efficiency. All windows exceed ENERGY STAR requirements and help reduce heating and cooling costs.

From lakeside homes in Lorne Park to townhouses near Square One, we understand Mississauga's diverse housing market. Our experienced installers work with all home types including detached houses, semi-detached homes, townhouses, and condo units.

We serve every Mississauga neighborhood including Port Credit, Streetsville, Erin Mills, Meadowvale, Cooksville, Clarkson, Mineola, Erindale, and Churchill Meadows. Contact our Mississauga team for professional window and door consultation.`,
    faqs: [
      { q: "Do you serve Port Credit and the Mississauga lakeshore?", a: "Yes, we serve all Mississauga neighborhoods including Port Credit, Lorne Park, Clarkson, and the entire lakeshore area." },
      { q: "Can you match windows for heritage homes in Streetsville?", a: "Absolutely. We offer window styles that complement heritage and older home architecture while providing modern energy efficiency." },
      { q: "What is the window replacement process in Mississauga?", a: "We start with a free consultation, provide detailed recommendations, and schedule installation at your convenience. Most projects complete in one day." }
    ]
  },
  markham: {
    title: "Markham Window & Door Services",
    desc: "Expert window installation and door replacement in Markham. Serving Unionville, Thornhill, Cornell, and all Markham communities.",
    neighborhoods: ["Unionville", "Thornhill", "Cornell", "Markham Village", "Milliken", "Cachet", "Angus Glen", "Wismer", "Berczy", "Box Grove", "Cathedral Town"],
    services: ["Vinyl Windows", "Casement Windows", "Picture Windows", "Bay Windows", "Awning Windows", "Entry Doors", "Front Doors", "Patio Doors", "French Doors", "Sliding Doors"],
    content: `Markham residents trust Windows Veterans GTA for professional window replacement and door installation. We serve homeowners throughout Markham, from the historic charm of Unionville to the modern communities of Cornell and Wismer.

Our Markham window services include vinyl window replacement, casement window installation, picture window replacement, and bay window installation. We work with all home styles in Markham, from established neighborhoods to new construction.

Markham door installation services include entry door replacement, front door installation, patio door services, and French door installation. Our Markham installers work with premium fiberglass, steel, and wood door options.

Markham homes benefit from energy-efficient windows designed for Ontario's climate. Our products feature triple-pane glass options, Low-E coatings, and insulated frames. All installations meet ENERGY STAR certification requirements.

We understand Markham's diverse communities. From character homes in Unionville Main Street to luxury properties in Cachet and Angus Glen, our team provides window and door solutions that enhance your home's appearance and performance.

Our Markham service area includes Unionville, Thornhill, Cornell, Markham Village, Milliken, Wismer, Berczy, Box Grove, and Cathedral Town. We also serve Markham homes near Highway 7, Highway 407, and throughout the city. Contact us for your Markham window consultation.`,
    faqs: [
      { q: "Do you work with heritage homes in Unionville?", a: "Yes, we have experience with heritage and character homes in Unionville, providing windows that respect the home's style while improving efficiency." },
      { q: "What window styles work best for Markham homes?", a: "We recommend energy-efficient vinyl windows with styles that complement your home's architecture. Our consultation includes style recommendations." },
      { q: "How long does door installation take in Markham?", a: "Most entry door installations in Markham are completed in one day. We schedule at your convenience and minimize disruption." }
    ]
  },
  scarborough: {
    title: "Scarborough Window & Door Installation",
    desc: "Reliable window replacement in Scarborough. Serving Agincourt, Scarborough Village, Guildwood, and all Scarborough neighborhoods.",
    neighborhoods: ["Agincourt", "Scarborough Village", "Guildwood", "West Hill", "The Bluffs", "Malvern", "Rouge", "Highland Creek", "Morningside", "Woburn", "Bendale", "Dorset Park"],
    services: ["Window Replacement", "Vinyl Windows", "Casement Windows", "Sliding Windows", "Bay Windows", "Picture Windows", "Entry Doors", "Patio Doors", "French Doors", "Storm Doors"],
    content: `Scarborough homeowners depend on Windows Veterans GTA for quality window replacement and door installation services. Our Scarborough team serves residential properties across this diverse community, from Agincourt to The Bluffs and everywhere in between.

We offer comprehensive window services in Scarborough including vinyl window replacement, casement window installation, sliding window replacement, and bay window installation. Our Scarborough installers work with all home types from bungalows to multi-story residences.

Scarborough door installation services include entry door replacement, front door installation, patio door services, and French door installation. We install fiberglass entry doors, steel security doors, and sliding glass patio doors for Scarborough homes.

Energy efficiency is crucial for Scarborough properties. Our windows feature triple-pane glass, Low-E coatings, and superior insulation ratings. All products meet ENERGY STAR certification for Ontario's climate zone.

Scarborough's established neighborhoods feature diverse housing styles. We work with post-war bungalows in Woburn, raised ranches in Agincourt, backsplits in Malvern, and custom homes in Guildwood. Our experienced team provides solutions for every home type.

Our Scarborough service area covers all neighborhoods including Agincourt, Scarborough Village, Guildwood, West Hill, The Bluffs, Malvern, Rouge, Highland Creek, Morningside, Woburn, Bendale, and Dorset Park. Contact our Scarborough team for your window and door consultation.`,
    faqs: [
      { q: "Do you serve all of Scarborough?", a: "Yes, we provide window and door services throughout Scarborough, from Agincourt to The Bluffs and every neighborhood in between." },
      { q: "What types of windows work best for older Scarborough homes?", a: "We recommend vinyl replacement windows that fit existing openings while providing modern energy efficiency. We assess each home individually." },
      { q: "Can you replace patio doors in Scarborough?", a: "Yes, we install sliding patio doors, French patio doors, and garden doors for Scarborough homes." }
    ]
  }
};
