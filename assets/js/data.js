/**
 * PROJECT - X3 AUTOMOTIVE
 * Inventory Store & Catalog Dataset (persisted via localStorage for live Owner updates)
 */
const X3_STORAGE_KEY = 'project_x3_inventory_v1';
const X3_CART_KEY = 'project_x3_inquiry_cart_v1';
const X3_CURRENCY_KEY = 'project_x3_currency_v1';
const X3_ALERTS_KEY = 'project_x3_restock_alerts_v1';

const X3_CATEGORIES = [
  {
    id: 'exhaust',
    name: 'Exhaust Systems',
    shortDesc: 'Titanium slip-ons, full headers & carbon end-caps',
    image: 'assets/images/part-exhaust.jpg'
  },
  {
    id: 'brakes',
    name: 'Brake Systems',
    shortDesc: 'Radial calipers, floating wave rotors & steel lines',
    image: 'assets/images/part-brakes.jpg'
  },
  {
    id: 'suspension',
    name: 'Suspension',
    shortDesc: 'Piggyback monoshocks, fork cartridges & dampers',
    image: 'assets/images/part-suspension.jpg'
  },
  {
    id: 'lighting',
    name: 'Lighting & LED',
    shortDesc: 'Projector headlights, DRL halos & sequential signals',
    image: 'assets/images/part-lighting.jpg'
  },
  {
    id: 'aero',
    name: 'Body & Aero',
    shortDesc: 'Forged carbon winglets, huggers & fairing kits',
    image: 'assets/images/part-aero.jpg'
  },
  {
    id: 'drivetrain',
    name: 'Drivetrain',
    shortDesc: 'Gold X-ring chains, billet sprockets & quickshifters',
    image: 'assets/images/part-drivetrain.jpg'
  },
  {
    id: 'controls',
    name: 'Controls & CNC',
    shortDesc: 'Adjustable rearsets, folding levers & bar-end mirrors',
    image: 'assets/images/part-controls.jpg'
  },
  {
    id: 'intake',
    name: 'Engine & Intake',
    shortDesc: 'High-flow filters, velocity stacks & oil coolers',
    image: 'assets/images/part-intake.jpg'
  }
];

const X3_BRANDS = [
  'AkraSpec', 'Brembo', 'Öhlins', 'Rizoma', 'DID Racing',
  'K&N Pro', 'Puig Aero', 'Gilles Tooling', 'X3 Forged', 'Valter Moto'
];

const X3_BIKE_MODELS = [
  'Universal',
  'Yamaha R1 / R6',
  'Yamaha MT-07 / MT-09',
  'Yamaha R15 / R3',
  'Kawasaki Ninja 400',
  'Kawasaki ZX-10R',
  'Honda CBR600RR',
  'Honda CB650R',
  'Suzuki GSX-R1000',
  'KTM Duke 390 / RC390',
  'Ducati Panigale V2'
];

const DEFAULT_PARTS = [
  {
    id: 'x3-exh-001',
    sku: 'X3-EXH-101',
    name: 'Apex Titanium Slip-On Exhaust w/ Carbon Cap',
    brand: 'AkraSpec',
    category: 'exhaust',
    priceLKR: 148500,
    priceUSD: 495,
    status: 'in-stock',
    stock: 7,
    maxStock: 10,
    restockEta: 'In Warehouse',
    featured: true,
    isNew: true,
    image: 'assets/images/part-exhaust.jpg',
    compatibility: ['Kawasaki Ninja 400', 'Yamaha R15 / R3', 'Honda CB650R', 'Universal'],
    variants: ['Brushed Titanium / Carbon', 'Heat-Tinted Blue / Carbon', 'Matte Black / Carbon'],
    warranty: '24 Months Manufacturer Warranty',
    weight: '1.85 kg',
    material: 'Grade 5 Titanium + 3K Twill Carbon Fiber',
    shortDesc: 'Lightweight slip-on canister delivering crisp acoustic tone, +3.4 hp mid-range gain, and removable dB killer.',
    description: 'TIG-welded from aerospace Grade 5 titanium with a hand-laid glossy carbon fiber end cap. Engineered for direct bolt-on fitment using your factory mounting points without ECU remapping required. Includes laser-cut stainless clamp, springs, and removable baffle.',
    specs: {
      'Tube Diameter': '51 mm Slip-On Inlet',
      'Weight Savings': '-2.6 kg vs OEM',
      'Sound Level': '94 dB (with dB killer) / 101 dB (open)',
      'Finish': 'Heat-Tinted Titanium & 3K Carbon',
      'Box Contents': 'Muffler, Link Pipe, Clamp, Springs, dB Killer'
    }
  },
  {
    id: 'x3-brk-002',
    sku: 'X3-BRK-204',
    name: 'Radial 4-Piston CNC Caliper & Floating Rotor Kit',
    brand: 'Brembo',
    category: 'brakes',
    priceLKR: 112000,
    priceUSD: 375,
    status: 'in-stock',
    stock: 5,
    maxStock: 8,
    restockEta: 'In Warehouse',
    featured: true,
    isNew: false,
    image: 'assets/images/part-brakes.jpg',
    compatibility: ['Yamaha R1 / R6', 'Kawasaki ZX-10R', 'Honda CBR600RR', 'Suzuki GSX-R1000'],
    variants: ['Gunmetal / Vermilion Carrier', 'Black / Gold Carrier', 'Silver / Red Carrier'],
    warranty: '18 Months Warranty',
    weight: '2.10 kg (kit)',
    material: '7075-T6 Billet Aluminum & High-Carbon Steel',
    shortDesc: 'Zero-fade street and track stopping power featuring 320 mm full-floating wave rotor and sintered pads.',
    description: 'Precision CNC-machined monoblock-style radial caliper matched with a 320 mm floating stainless brake disc. Anodized inner carrier dissipates extreme heat during aggressive canyon or track braking while improving lever modulation.',
    specs: {
      'Rotor Diameter': '320 mm (Full Floating)',
      'Piston Setup': '4x 34 mm Hard-Anodized',
      'Bolt Pitch': '100 mm / 108 mm Radial',
      'Pads Included': 'HH+ Sintered Track/Street',
      'Recommended Fluid': 'DOT 4 / DOT 5.1'
    }
  },
  {
    id: 'x3-sus-003',
    sku: 'X3-SUS-308',
    name: 'Pro Series Piggyback Rear Monoshock Absorber',
    brand: 'Öhlins',
    category: 'suspension',
    priceLKR: 215000,
    priceUSD: 715,
    status: 'low-stock',
    stock: 2,
    maxStock: 6,
    restockEta: 'Next batch: Jan 14',
    featured: true,
    isNew: true,
    image: 'assets/images/part-suspension.jpg',
    compatibility: ['Yamaha MT-07 / MT-09', 'Kawasaki Ninja 400', 'KTM Duke 390 / RC390'],
    variants: ['Standard Spring (70–85 kg)', 'Heavy Spring (85–105 kg)'],
    warranty: '24 Months Service Warranty',
    weight: '3.40 kg',
    material: 'Forged Alloy Body + Chromoly Shaft',
    shortDesc: 'Fully adjustable nitrogen piggyback rear shock with independent compression, rebound, and preload control.',
    description: 'Transform corner stability and mid-turn feedback. Built around a high-volume remote nitrogen reservoir that prevents fade over rough roads or sustained circuit sessions. Includes CNC preload spanners and baseline setup card.',
    specs: {
      'Rebound Damping': '32 Clicks Adjustable',
      'Compression': '24 Clicks High/Low Speed',
      'Eye-to-Eye Length': '310 mm (+/- 5 mm ride height)',
      'Shaft Coating': 'Hard-Chrome Low-Friction',
      'Spring Rate': '95 N/mm (Standard)'
    }
  },
  {
    id: 'x3-lgt-004',
    sku: 'X3-LGT-412',
    name: 'Phantom Smoked LED Projector Headlight w/ DRL Halo',
    brand: 'X3 Forged',
    category: 'lighting',
    priceLKR: 46500,
    priceUSD: 155,
    status: 'in-stock',
    stock: 11,
    maxStock: 12,
    restockEta: 'In Warehouse',
    featured: true,
    isNew: true,
    image: 'assets/images/part-lighting.jpg',
    compatibility: ['Universal', 'Yamaha MT-07 / MT-09', 'KTM Duke 390 / RC390', 'Honda CB650R'],
    variants: ['6000K Ice White DRL', 'White DRL + Amber Sequential Turn'],
    warranty: '12 Months Replacement Warranty',
    weight: '0.92 kg',
    material: 'Polycarbonate Lens + Die-Cast Aluminum Housing',
    shortDesc: '6,800-lumen dual projector optical beam with razor-sharp cutoff and IP68 weather sealing.',
    description: 'Direct plug-and-play H4/3-pin projector headlight unit designed for aggressive night visibility. Smoked polycarbonate outer lens shields dual Osram-grade LED projectors paired with bright angular daytime running halos.',
    specs: {
      'Output': '6,800 Lumens (High) / 4,200 Lumens (Low)',
      'Color Temp': '6000K Pure Daylight White',
      'Waterproof Rating': 'IP68 Sealed Die-Cast Body',
      'Operating Voltage': '12V – 24V DC',
      'Lifespan': '50,000+ Hours'
    }
  },
  {
    id: 'x3-aer-005',
    sku: 'X3-AER-501',
    name: 'Forged Carbon Fiber Downforce Winglet Kit',
    brand: 'Puig Aero',
    category: 'aero',
    priceLKR: 58900,
    priceUSD: 196,
    status: 'in-stock',
    stock: 6,
    maxStock: 8,
    restockEta: 'In Warehouse',
    featured: true,
    isNew: true,
    image: 'assets/images/part-aero.jpg',
    compatibility: ['Kawasaki Ninja 400', 'Kawasaki ZX-10R', 'Yamaha R1 / R6', 'Ducati Panigale V2'],
    variants: ['Gloss Forged Carbon', 'Matte Forged Carbon', '3K Twill Gloss'],
    warranty: '12 Months Fitment Warranty',
    weight: '0.42 kg (pair)',
    material: 'Autoclave Forged Carbon Fiber',
    shortDesc: 'Track-inspired front side aero winglets adding visual aggression and high-speed front-end stability.',
    description: 'Molded using autoclave-cured forged carbon sheets for high rigidity at featherweight mass. Creates subtle downforce above 140 km/h while hugging factory fairing contours tightly. Supplied with stainless hardware and 3M VHB primer pads.',
    specs: {
      'Construction': 'Pre-Preg Autoclave Forged Carbon',
      'Downforce Gain': '~4.2 kg @ 200 km/h',
      'Mount Type': 'No-Drill Bolt/VHB Hybrid',
      'Clear Coat': 'UV-Resistant Automotive Ceramic',
      'Piece Count': 'Left & Right Winglet Set'
    }
  },
  {
    id: 'x3-drv-006',
    sku: 'X3-DRV-615',
    name: '520 Gold X-Ring Chain & CNC Rear Sprocket Kit',
    brand: 'DID Racing',
    category: 'drivetrain',
    priceLKR: 42800,
    priceUSD: 143,
    status: 'in-stock',
    stock: 9,
    maxStock: 10,
    restockEta: 'In Warehouse',
    featured: true,
    isNew: false,
    image: 'assets/images/part-drivetrain.jpg',
    compatibility: ['Kawasaki Ninja 400', 'Yamaha R15 / R3', 'KTM Duke 390 / RC390', 'Honda CBR600RR'],
    variants: ['41T Stock Ratio', '43T Acceleration Ratio', '45T Stunt / Track Ratio'],
    warranty: '15,000 km Stretch Warranty',
    weight: '2.35 kg (set)',
    material: 'Chromoly Gold-Plated Steel / 7075 Alloy Sprocket',
    shortDesc: 'Low-friction heavy-duty 520 X-ring chain paired with a hard-anodized black CNC rear sprocket.',
    description: 'Cuts parasitic drivetrain drag and withstands hard launches. Heat-treated steel rollers retain lubricant inside quad-lip X-ring seals for twice the lifespan of standard O-ring chains, while the precision-machined rear sprocket shaves rotating mass.',
    specs: {
      'Pitch / Links': '520 / 120 Links (Cut-to-Fit)',
      'Tensile Strength': '3,850 kgf / 8,490 lbs',
      'Seal Type': 'Quad-Lip X-Ring',
      'Master Link': 'Rivet & Clip Included',
      'Sprocket Finish': 'Hard Black Anodized'
    }
  },
  {
    id: 'x3-ctl-007',
    sku: 'X3-CTL-709',
    name: 'CNC Adjustable Rearset Footpeg & Lever Kit',
    brand: 'Gilles Tooling',
    category: 'controls',
    priceLKR: 79500,
    priceUSD: 265,
    status: 'low-stock',
    stock: 2,
    maxStock: 8,
    restockEta: 'Restocking: Jan 18',
    featured: true,
    isNew: false,
    image: 'assets/images/part-controls.jpg',
    compatibility: ['Yamaha R1 / R6', 'Kawasaki Ninja 400', 'Suzuki GSX-R1000', 'Honda CBR600RR'],
    variants: ['Matte Black / Red Dials', 'All Black Stealth', 'Titanium / Gold Dials'],
    warranty: '18 Months Warranty',
    weight: '1.38 kg',
    material: 'CNC 6061-T6 Billet Aluminum',
    shortDesc: '8-position knurled racing rearsets with dual-bearing shift/brake pivots and folding lever tips.',
    description: 'Dial in your riding triangle for street comfort or knee-down lean angle clearance. High-grip CNC knurled footpegs lock boots in dry or wet conditions, with stainless fasteners and support for both standard and GP reverse shift patterns.',
    specs: {
      'Adjustability': '8 Positions (Up 15–35 mm / Back 10–30 mm)',
      'Bearings': 'Sealed Dual Ball Bearings',
      'Shift Pattern': 'Standard & GP Reverse Compatible',
      'Heel Guards': 'Cutout Billet Aluminum',
      'Coating': 'Type-III Hard Anodized'
    }
  },
  {
    id: 'x3-int-008',
    sku: 'X3-INT-802',
    name: 'High-Flow Velocity Stack & Conical Air Filter Kit',
    brand: 'K&N Pro',
    category: 'intake',
    priceLKR: 34900,
    priceUSD: 116,
    status: 'in-stock',
    stock: 14,
    maxStock: 16,
    restockEta: 'In Warehouse',
    featured: true,
    isNew: false,
    image: 'assets/images/part-intake.jpg',
    compatibility: ['Universal', 'Yamaha MT-07 / MT-09', 'Honda CB650R', 'KTM Duke 390 / RC390'],
    variants: ['51 mm Flange', '54 mm Flange', '60 mm Flange'],
    warranty: 'Lifetime Washable Element',
    weight: '0.58 kg',
    material: 'Cotton Gauze + CNC Billet Funnel + Carbon Shield',
    shortDesc: 'Washable high-flow intake cone with billet velocity stack that sharpens throttle response & induction roar.',
    description: 'Replaces restrictive paper airboxes with a multi-layered oiled cotton gauze element shielded by lightweight carbon housing. Billet aluminum velocity funnel smooths incoming airflow straight into the throttle body for crisp mid-to-top-end pull.',
    specs: {
      'Airflow Increase': '+28% vs OEM Paper Element',
      'Filtration': '99.1% Down to 10 Microns',
      'Maintenance': 'Washable & Reusable Every 15,000 km',
      'Flange Collar': 'Vibration-Damping Silicone',
      'Clamp Included': 'Stainless Worm-Gear Clamp'
    }
  },
  {
    id: 'x3-exh-009',
    sku: 'X3-EXH-114',
    name: 'Full-System Titanium Header & Underbelly Muffler',
    brand: 'AkraSpec',
    category: 'exhaust',
    priceLKR: 295000,
    priceUSD: 985,
    status: 'pre-order',
    stock: 0,
    maxStock: 4,
    restockEta: 'Arriving: Jan 26, 2027',
    featured: false,
    isNew: true,
    image: 'assets/images/part-exhaust.jpg',
    compatibility: ['Yamaha MT-07 / MT-09', 'Ducati Panigale V2'],
    variants: ['Raw Titanium', 'Ceramic Satin Black'],
    warranty: '24 Months Warranty',
    weight: '3.20 kg',
    material: 'Hydroformed Titanium Headers',
    shortDesc: 'Race-spec full exhaust system shedding over 4.5 kg while unlocking peak top-end horsepower.',
    description: 'Built to order with swept hydroformed titanium header pipes merged into a compact underbelly collector. Ideal for riders planning a dyno flash or Stage 2 tune. Reserve now from our January shipment.',
    specs: {
      'Power Gain': '+6.8 hp Peak (with ECU Tune)',
      'O2 Bung': 'Dual Wideband / Factory Sensor Ready',
      'Weight Savings': '-4.7 kg vs OEM Full System',
      'Lead Time': 'Pre-order batch arriving Jan 26',
      'Finish': 'Natural Heat-Cured Titanium'
    }
  },
  {
    id: 'x3-brk-010',
    sku: 'X3-BRK-219',
    name: '19RCS Forged Radial Brake Master Cylinder',
    brand: 'Brembo',
    category: 'brakes',
    priceLKR: 98000,
    priceUSD: 325,
    status: 'out-of-stock',
    stock: 0,
    maxStock: 6,
    restockEta: 'Est. Restock: Feb 04, 2027',
    featured: false,
    isNew: false,
    image: 'assets/images/part-brakes.jpg',
    compatibility: ['Yamaha R1 / R6', 'Kawasaki ZX-10R', 'Suzuki GSX-R1000', 'Ducati Panigale V2'],
    variants: ['19x18/20 Ratio', '17x18/20 Single Disc'],
    warranty: '24 Months Official Warranty',
    weight: '0.35 kg',
    material: 'Forged Aluminum Body',
    shortDesc: 'Variable leverage-ratio radial master cylinder giving razor-sharp brake lever feel and feedback.',
    description: 'Switch between 18 mm (track precision) and 20 mm (street immediacy) pivot ratios in seconds with a flathead screwdriver. Currently sold out — register for an instant restock alert below.',
    specs: {
      'Piston Diameter': '19 mm / 17 mm',
      'Pivot Ratio': 'Adjustable 18 / 20 mm',
      'Lever': 'CNC Folding Long/Short Tip',
      'Microswitch': 'Included for Brake Light',
      'Reservoir': 'Smoked Tinted Kit Optional'
    }
  },
  {
    id: 'x3-sus-011',
    sku: 'X3-SUS-322',
    name: 'Adjustable Hydraulic Steering Damper Kit',
    brand: 'Öhlins',
    category: 'suspension',
    priceLKR: 86000,
    priceUSD: 287,
    status: 'in-stock',
    stock: 4,
    maxStock: 6,
    restockEta: 'In Warehouse',
    featured: false,
    isNew: false,
    image: 'assets/images/part-suspension.jpg',
    compatibility: ['Kawasaki ZX-10R', 'Yamaha R1 / R6', 'Suzuki GSX-R1000', 'Universal'],
    variants: ['Gold Anodized', 'Stealth Black'],
    warranty: '18 Months Warranty',
    weight: '0.68 kg',
    material: 'CNC Billet Aluminum + Nitrogen Pressurized Tube',
    shortDesc: 'Eliminates high-speed headshake and tank-slappers across bumpy tarmac with 20-click damping.',
    description: 'Twin-tube hydraulic design maintains stable damping viscosity even under heavy track heat. Includes anodized mounting clamp options for top triple-tree installation.',
    specs: {
      'Stroke': '68 mm / 120 mm',
      'Click Settings': '20 Progressive Clicks',
      'Body Material': '7075-T6 Hard Anodized',
      'Mount Kit': 'Universal Clamp Included',
      'Oil Seal': 'Low-Friction Double Lip'
    }
  },
  {
    id: 'x3-lgt-012',
    sku: 'X3-LGT-428',
    name: 'Sequential Flowing LED Tail & Signal Conversion',
    brand: 'Rizoma',
    category: 'lighting',
    priceLKR: 24500,
    priceUSD: 82,
    status: 'low-stock',
    stock: 3,
    maxStock: 12,
    restockEta: 'Restocking: Jan 12',
    featured: false,
    isNew: true,
    image: 'assets/images/part-lighting.jpg',
    compatibility: ['Universal', 'Kawasaki Ninja 400', 'Yamaha R15 / R3', 'Honda CB650R'],
    variants: ['Smoked Lens', 'Clear Lens'],
    warranty: '12 Months Warranty',
    weight: '0.31 kg',
    material: 'ABS Housing + Smoked Acrylic Lens',
    shortDesc: 'Integrated brake lamp and sweeping amber turn indicators with built-in load resistors.',
    description: 'Clean up your rear fender eliminator setup with ultra-bright sequential LED arrays. Plug-and-play resistors prevent hyper-flash on modern bike harnesses.',
    specs: {
      'Voltage': '12V DC',
      'Functions': 'Running, Brake, Sequential L/R Signal',
      'Resistors': 'Integrated Anti-Hyperflash',
      'Sealing': 'IP67 Waterproof',
      'Mounting': 'OEM Tab + Universal Bracket'
    }
  },
  {
    id: 'x3-aer-013',
    sku: 'X3-AER-518',
    name: 'Carbon Fiber Rear Tire Hugger & Chain Guard',
    brand: 'X3 Forged',
    category: 'aero',
    priceLKR: 39800,
    priceUSD: 133,
    status: 'pre-order',
    stock: 0,
    maxStock: 6,
    restockEta: 'Arriving: Jan 21, 2027',
    featured: false,
    isNew: false,
    image: 'assets/images/part-aero.jpg',
    compatibility: ['Yamaha MT-07 / MT-09', 'Honda CB650R', 'Kawasaki Ninja 400'],
    variants: ['Gloss 3K Twill', 'Matte Forged Carbon'],
    warranty: '12 Months Fitment Warranty',
    weight: '0.38 kg',
    material: 'Real Pre-Preg Carbon Fiber',
    shortDesc: 'Replaces bulky plastic swingarm guards with featherweight autoclave carbon and stainless chain shield.',
    description: 'Shields your expensive rear monoshock from road grit and chain fling while giving the swingarm a true factory race-bike finish.',
    specs: {
      'Material': '100% Pre-Preg Carbon (No Fiberglass)',
      'Clear Coat': 'Gloss UV Polyurethane',
      'Fitment': 'Direct OEM Swingarm Bolts',
      'Coverage': 'Integrated Chain Guard Section',
      'Pre-Order Deposit': '20% Reservation Option'
    }
  },
  {
    id: 'x3-ctl-014',
    sku: 'X3-CTL-724',
    name: 'CNC Folding Brake & Clutch Lever Pair (Pro Guard)',
    brand: 'Valter Moto',
    category: 'controls',
    priceLKR: 28500,
    priceUSD: 95,
    status: 'in-stock',
    stock: 16,
    maxStock: 20,
    restockEta: 'In Warehouse',
    featured: false,
    isNew: false,
    image: 'assets/images/part-controls.jpg',
    compatibility: ['Universal', 'Kawasaki Ninja 400', 'Yamaha R15 / R3', 'KTM Duke 390 / RC390', 'Honda CB650R'],
    variants: ['Black / Red Adjuster', 'Black / Gold Adjuster', 'Titanium / Black Adjuster'],
    warranty: '12 Months Warranty',
    weight: '0.34 kg (pair)',
    material: '6061-T6 CNC Billet Aluminum',
    shortDesc: '6-stage reach adjustable folding levers that resist snapping in minor tip-overs.',
    description: 'Ergonomically chamfered blades eliminate hand fatigue on long rides and twisty passes. Folding pivot hinge pops upward on impact to keep you rolling.',
    specs: {
      'Reach Settings': '6-Click Thumb Dial',
      'Length': 'Extendable 150 mm – 180 mm',
      'Pivot Hardware': 'Stainless Steel Bushings',
      'Logo Finish': 'Clean Stealth Anodized',
      'Pair Included': 'Brake + Clutch Levers'
    }
  },
  {
    id: 'x3-drv-015',
    sku: 'X3-DRV-633',
    name: 'Bi-Directional Quickshifter Sensor Module',
    brand: 'Gilles Tooling',
    category: 'drivetrain',
    priceLKR: 94000,
    priceUSD: 313,
    status: 'out-of-stock',
    stock: 0,
    maxStock: 5,
    restockEta: 'Est. Restock: Feb 10, 2027',
    featured: false,
    isNew: false,
    image: 'assets/images/part-drivetrain.jpg',
    compatibility: ['Yamaha MT-07 / MT-09', 'Kawasaki Ninja 400', 'Honda CBR600RR', 'Suzuki GSX-R1000'],
    variants: ['Standard Shift', 'GP Reverse Shift'],
    warranty: '18 Months Electronics Warranty',
    weight: '0.29 kg',
    material: 'Sealed Billet Strain-Gauge Sensor',
    shortDesc: 'Clutchless full-throttle upshifts and auto-blip downshifts tuned via smartphone app.',
    description: 'Precision strain-gauge sensor detects lever pressure instantaneously with customizable kill times per gear. Currently out of stock — click Notify Me for priority access when our next shipment lands.',
    specs: {
      'Kill Time Range': '40 ms – 110 ms Tunable',
      'App Support': 'Bluetooth iOS / Android',
      'Weatherproofing': 'IP67 Potted Electronics',
      'Sensor Type': 'Push & Pull Dual Strain-Gauge',
      'Harness': 'Model-Specific Coil Loom'
    }
  },
  {
    id: 'x3-int-016',
    sku: 'X3-INT-819',
    name: 'Billet Aluminum Oil Cooler Guard & Performance Kit',
    brand: 'X3 Forged',
    category: 'intake',
    priceLKR: 31500,
    priceUSD: 105,
    status: 'in-stock',
    stock: 8,
    maxStock: 10,
    restockEta: 'In Warehouse',
    featured: false,
    isNew: true,
    image: 'assets/images/part-intake.jpg',
    compatibility: ['Yamaha R1 / R6', 'Kawasaki ZX-10R', 'Suzuki GSX-R1000', 'Ducati Panigale V2'],
    variants: ['Anodized Stealth Black', 'Brushed Titanium'],
    warranty: '12 Months Warranty',
    weight: '0.44 kg',
    material: 'Laser-Cut 5052 Aluminum + Braided Lines',
    shortDesc: 'Protects radiator fins from track debris while improving high-load thermal stability.',
    description: 'Hexagonal honeycomb mesh maximizes laminar airflow directly to cooling fins while deflecting gravel and tire rubber. Paired with rubber vibration isolators for silent fitment.',
    specs: {
      'Mesh Pattern': 'High-Flow Hexagonal 1.8 mm',
      'Temp Drop': 'Up to -6°C Oil Temp in Traffic',
      'Install Time': '15 Minutes Bolt-On',
      'Hardware': 'Anti-Vibration Isolators + Zip Tabs',
      'Finish': 'Thermal Powdercoat Black'
    }
  }
];

const X3_BUILDS = [
  {
    id: 'build-track-01',
    title: 'PROJECT-01: Track Spec Ninja 400',
    tag: 'Circuit Ready',
    owner: 'Colombo Track Collective',
    image: 'assets/images/build-track.jpg',
    summary: 'Built for maximum corner speed, reduced unsprung mass, and confident trail-braking around Katukurunda circuit.',
    stats: { weight: '-9.4 kg', power: '+4.8 hp', buildTime: '6 Days' },
    partIds: ['x3-exh-001', 'x3-aer-005', 'x3-sus-003', 'x3-ctl-007', 'x3-drv-006']
  },
  {
    id: 'build-street-02',
    title: 'PROJECT-02: Midnight Streetfighter MT-07',
    tag: 'Urban Spec',
    owner: 'K. Jayawardena',
    image: 'assets/images/build-street.jpg',
    summary: 'Aggressive naked silhouette combining sharp LED optics, crisp torque-rich induction roar, and forged cockpit controls.',
    stats: { weight: '-6.1 kg', power: '+5.2 hp', buildTime: '4 Days' },
    partIds: ['x3-lgt-004', 'x3-int-008', 'x3-ctl-014', 'x3-lgt-012', 'x3-exh-009']
  }
];

const X3_FAQS = [
  {
    q: 'How accurate is the part availability shown on PROJECT - X3?',
    a: 'All availability statuses (In Stock, Low Stock, Pre-Order, Out of Stock) and unit counts are synced live from our workshop inventory panel. For urgent same-day pickups, we recommend clicking "Reserve via WhatsApp" to hold your unit for 24 hours.'
  },
  {
    q: 'Do you offer professional installation and tuning?',
    a: 'Yes. Our in-house automotive technicians handle slip-on & full exhaust installs, suspension sag tuning, radial brake bleeds, LED wiring, drivetrain swaps, and custom aerodynamic fitment at our showroom workshop.'
  },
  {
    q: 'Can I pre-order or request out-of-stock modification parts?',
    a: 'Absolutely. Items marked Pre-Order include our confirmed shipment ETA. Out-of-stock parts allow you to join the instant Restock Alert list or request an air-freight express order (7–12 business days) through our Contact page.'
  },
  {
    q: 'Do you deliver spare parts island-wide / internationally?',
    a: 'We dispatch insured courier deliveries island-wide within 1–3 working days with shockproof packaging. Express regional shipping is also available on request with tracking numbers shared immediately.'
  },
  {
    q: 'Are the aftermarket parts guaranteed authentic?',
    a: '100%. Every exhaust, brake caliper, suspension unit, and carbon kit is sourced through authorized distributors or engineered under our X3 Forged QC standard, backed by written warranty coverage.'
  }
];

/* ========================
   Storage & State Helpers
   ======================== */

function x3GetParts() {
  try {
    const raw = localStorage.getItem(X3_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(X3_STORAGE_KEY, JSON.stringify(DEFAULT_PARTS));
      return structuredClone(DEFAULT_PARTS);
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : structuredClone(DEFAULT_PARTS);
  } catch (e) {
    return structuredClone(DEFAULT_PARTS);
  }
}

function x3SaveParts(parts) {
  localStorage.setItem(X3_STORAGE_KEY, JSON.stringify(parts));
  window.dispatchEvent(new CustomEvent('x3:inventory-updated', { detail: { parts } }));
}

function x3ResetParts() {
  localStorage.setItem(X3_STORAGE_KEY, JSON.stringify(DEFAULT_PARTS));
  window.dispatchEvent(new CustomEvent('x3:inventory-updated', { detail: { parts: structuredClone(DEFAULT_PARTS) } }));
  return structuredClone(DEFAULT_PARTS);
}

function x3GetPartById(id) {
  return x3GetParts().find(p => p.id === id) || null;
}

function x3GetCurrency() {
  return localStorage.getItem(X3_CURRENCY_KEY) || 'LKR';
}

function x3SetCurrency(cur) {
  localStorage.setItem(X3_CURRENCY_KEY, cur);
  window.dispatchEvent(new CustomEvent('x3:currency-updated', { detail: { currency: cur } }));
}

function x3FormatPrice(part, overrideCur) {
  const cur = overrideCur || x3GetCurrency();
  if (cur === 'USD') {
    const usd = Number(part.priceUSD ?? Math.round((part.priceLKR || 0) / 300));
    return '$' + usd.toLocaleString('en-US');
  }
  const lkr = Number(part.priceLKR || 0);
  return 'LKR ' + lkr.toLocaleString('en-US');
}

function x3GetCart() {
  try {
    return JSON.parse(localStorage.getItem(X3_CART_KEY) || '[]');
  } catch {
    return [];
  }
}

function x3SaveCart(cart) {
  localStorage.setItem(X3_CART_KEY, JSON.stringify(cart));
  window.dispatchEvent(new CustomEvent('x3:cart-updated', { detail: { cart } }));
}

function x3AddToCart(partId, qty = 1, variant = '') {
  const part = x3GetPartById(partId);
  if (!part) return;
  const cart = x3GetCart();
  const chosenVariant = variant || (part.variants && part.variants[0]) || 'Standard';
  const existing = cart.find(item => item.partId === partId && item.variant === chosenVariant);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      partId: part.id,
      sku: part.sku,
      name: part.name,
      image: part.image,
      priceLKR: part.priceLKR,
      priceUSD: part.priceUSD,
      status: part.status,
      variant: chosenVariant,
      qty
    });
  }
  x3SaveCart(cart);
  x3ShowToast(`Added "${part.name}" to your inquiry list`, 'success');
}

function x3UpdateCartQty(index, delta) {
  const cart = x3GetCart();
  if (!cart[index]) return;
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  x3SaveCart(cart);
}

function x3RemoveFromCart(index) {
  const cart = x3GetCart();
  cart.splice(index, 1);
  x3SaveCart(cart);
}

function x3ClearCart() {
  x3SaveCart([]);
}

function x3SaveRestockAlert(partId, contact) {
  try {
    const list = JSON.parse(localStorage.getItem(X3_ALERTS_KEY) || '[]');
    list.push({ partId, contact, createdAt: new Date().toISOString() });
    localStorage.setItem(X3_ALERTS_KEY, JSON.stringify(list));
  } catch {}
}

function x3StatusMeta(status) {
  switch (status) {
    case 'in-stock':
      return { label: 'In Stock', className: 'badge-in-stock', barColor: '#10b981', rank: 1 };
    case 'low-stock':
      return { label: 'Low Stock', className: 'badge-low-stock', barColor: '#f59e0b', rank: 2 };
    case 'pre-order':
      return { label: 'Pre-Order', className: 'badge-pre-order', barColor: '#38bdf8', rank: 3 };
    case 'out-of-stock':
    default:
      return { label: 'Out of Stock', className: 'badge-out-of-stock', barColor: '#ef4444', rank: 4 };
  }
}

function x3GetCategoryName(catId) {
  const found = X3_CATEGORIES.find(c => c.id === catId);
  return found ? found.name : catId;
}
