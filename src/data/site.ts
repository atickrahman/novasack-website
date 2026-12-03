// All site content lives here, so text changes never require touching page markup.

export const site = {
  name: 'Nova Sack & Packaging Solution',
  shortName: 'Nova Sack',
  tagline: 'Engineered packaging, delivered with precision.',
  description:
    'Nova Sack & Packaging Solution is a Chattogram-based manufacturer of polypropylene (PP) woven sacks, big bags, laminated bags and fertilizer bags, custom-made for agro, fertilizer, cement, chemical, sugar and tea industries.',
  established: 2023,
  phone: '+880 1841-557678',
  phoneHref: 'tel:+8801841557678',
  whatsapp: '8801841557678', // sales / quotes, used for https://wa.me/<number>
  careerWhatsapp: '8801814557678', // CVs go here. TODO: confirm with client (01814… vs 01841…)
  email: 'novasackind@gmail.com',
  address: {
    line1: '52/A Fouzderhut, Industrial Area',
    line2: 'Pahartoli, Chattogram, Bangladesh',
    street: '52/A Fouzderhut, Industrial Area, Pahartoli',
    city: 'Chattogram',
    country: 'BD',
  },
  // Factory map pin. TODO: in Google Maps, right-click the exact factory spot,
  // click the coordinates to copy them, and paste here (e.g. lat: 22.4012, lng: 91.7731).
  // While these are null the map shows the street address instead.
  map: { lat: 22.353258 as number | null, lng: 91.769536 as number | null, query: 'Nova Sack and Packaging Solution, Sagorika Rd, Chattogram' },
  // Web3Forms access key (free at web3forms.com). TODO: replace before going live
  web3formsKey: 'YOUR_WEB3FORMS_ACCESS_KEY',
  social: {
    facebook: '', // e.g. https://facebook.com/novasack
    linkedin: '',
  },
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Capacity', href: '/capacity' },
  { label: 'Industries', href: '/industries' },
  { label: 'Contact', href: '/contact' },
];

// Home page slideshow. Add/remove slides freely; images go in public/images/
export const heroSlides = [
  {
    image: '/images/loom.jpg',
    eyebrow: 'Est. 2023 · Chattogram, Bangladesh',
    title: 'Heavy-duty PP packaging,',
    highlight: 'made to your specification.',
    text: 'Engineered packaging, delivered with precision.',
  },
  {
    image: '/images/pp-bags.jpg',
    eyebrow: 'Custom printing & finishing',
    title: 'Your brand on every bag,',
    highlight: 'in full colour.',
    text: 'Multi-colour printing, lamination options and made-to-measure sizes.',
  },
  {
    image: '/images/tape-rolls.jpg',
    eyebrow: 'Capacity you can rely on',
    title: '200 MT tape line,',
    highlight: '2 million meters a month.',
    text: 'An integrated six-stage process, from tape extrusion to delivery.',
  },
  {
    image: '/images/loom-wide.jpg',
    eyebrow: 'Modern machinery',
    title: 'Built on machinery from',
    highlight: 'China, India, Korea & Taiwan.',
    text: 'Highly functional products built on the latest capital machinery.',
  },
];

export const stats = [
  { value: '2023', label: 'Year established' },
  { value: '4', label: 'Machinery source countries' },
  { value: '~2M', label: 'Meters loom output / month' },
  { value: '15', label: 'Valued corporate clients' },
];

export const capacity = [
  { value: '200', unit: 'Metric ton / month', label: 'Tape line' },
  { value: '2 Million', unit: 'Meters / month (approx.)', label: 'Loom capacity' },
  { value: '6', unit: 'Integrated, tape to delivery', label: 'Production stages' },
];

export const values = [
  { title: 'Quality', text: 'Premium-grade products' },
  { title: 'Innovation', text: 'Always improving' },
  { title: 'Sustainability', text: 'Responsible practices' },
  { title: 'Service', text: 'Timely and reliable' },
];

export const products = [
  {
    slug: 'pp-woven-sacks',
    title: 'PP Woven Sacks',
    text: 'Engineered to withstand heavy loads. Ideal for agro-based products, fertilizers, cement and chemicals, in custom shapes and sizes.',
    image: '/images/pp-bags.jpg',
  },
  {
    slug: 'big-bags',
    title: 'Big Bags',
    text: 'High-capacity bulk bags widely used for packing sugar and fertilizers, built for safe handling and transport.',
    image: '/images/loom.jpg',
  },
  {
    slug: 'laminated-bags',
    title: 'Laminated Bags',
    text: 'Moisture-resistant laminated bags that protect contents such as tea and chemicals from damp and contamination.',
    image: '/images/tape-rolls.jpg',
  },
  {
    slug: 'fertilizer-bags',
    title: 'Fertilizer Bags',
    text: 'Robust, purpose-made packaging for fertilizer, strong enough for industrial volumes and long-distance supply.',
    image: '/images/loom-wide.jpg',
  },
];

export const industries = ['Agro Products', 'Fertilizer', 'Cement', 'Chemicals', 'Sugar', 'Tea', 'Flour & Feed'];

// Where PP bags are used. Shown on the Industries page and the home page.
export const sectors = [
  { title: 'Agro Products', text: 'Rice, wheat, maize, pulses and seeds, packed in strong, breathable woven sacks.', product: 'PP Woven Sacks' },
  { title: 'Fertilizer', text: 'Urea, TSP, DAP and potash in heavy-duty bags built for industrial volumes.', product: 'Fertilizer Bags' },
  { title: 'Cement', text: 'Cement and construction materials in tough sacks that resist tearing and dust.', product: 'PP Woven Sacks' },
  { title: 'Chemicals', text: 'Industrial chemicals, resins and powders in laminated bags that keep moisture out.', product: 'Laminated Bags' },
  { title: 'Sugar', text: 'Refined and raw sugar in standard sacks and high-capacity big bags.', product: 'Big Bags' },
  { title: 'Tea', text: 'Laminated bags that protect tea from damp and contamination.', product: 'Laminated Bags' },
  { title: 'Flour & Feed', text: 'Flour, rice bran, and poultry, cattle and fish feed in printed woven sacks.', product: 'PP Woven Sacks' },
];

export const careerPositions = [
  'Machine Operator',
  'Production Supervisor',
  'Quality Control',
  'Sales & Marketing',
  'Accounts & Admin',
  'Store & Logistics',
  'Other',
];

export const process = [
  { title: 'Tape Extrusion', text: 'PP granules are extruded and stretched into high-tenacity tapes.' },
  { title: 'Weaving', text: 'Circular looms weave the tapes into tubular or flat fabric.' },
  { title: 'Lamination', text: 'An optional coating adds moisture and dust protection.' },
  { title: 'Cutting', text: 'Fabric is cut precisely to the bag size you specify.' },
  { title: 'Printing', text: 'Multi-colour printing carries your brand and product details.' },
  { title: 'Sewing & Delivery', text: 'Bags are stitched, inspected, baled and delivered on schedule.' },
];

export const machineryCountries = ['China', 'India', 'Korea', 'Taiwan'];

// TODO: confirm with the client that these names (and later, logos) may be shown publicly
export const clients = [
  'BCIC',
  'KAFCO',
  'S A Group',
  'Abul Khair Group',
  'M/S Sheikh Brothers, Khulna',
  'M/s Mosharrof Brothers',
  'TSP Fertilizer',
  'Sugar Mills',
  'Flour Mills',
];

export const founder = {
  name: 'Munir Hossain',
  role: 'Founder & CEO',
  image: '/images/founder.jpg',
  quote: 'A partnership that goes beyond packaging.',
  message: [
    'Welcome to Nova Sack & Packaging Solution, a leading force in manufacturing and supplying polypropylene bags tailored to diverse packaging needs. Established in 2023, we are committed to comprehensive packaging solutions that align seamlessly with each customer’s unique requirements and specifications.',
    'Our core strength is customization. We offer bags in many shapes and sizes, engineered to withstand heavy loads for agro-based products, fertilizers, cement, chemicals and more. Our range also includes big bags for sugar and fertilizer, and laminated bags that protect tea and chemicals from moisture.',
    'Our commitment to excellence is reflected in our modern machinery, sourced from renowned manufacturers in China, India, Korea and Taiwan, so that our products are both highly functional and built on the latest advances in capital machinery.',
    'Choose Nova Sack for a collaboration that ensures your products are not only protected, but presented with distinction and care.',
  ],
};
