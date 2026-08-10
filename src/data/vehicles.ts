import { Vehicle, Testimonial } from '../types';

export const INITIAL_VEHICLES: Vehicle[] = [
  {
    id: 'yy-veh-001',
    make: 'Toyota',
    model: 'Prado VX-L V6',
    year: 2021,
    category: 'SUV',
    condition: 'Foreign Used / Tokunbo',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: '38,500 km',
    engine: '4.0L V6 24V DOHC Dual VVT-i',
    exteriorColor: 'Super White',
    interiorColor: 'Premium Black Leather',
    drivetrain: 'Full-time 4WD',
    description: 'Extremely clean Tokunbo 2021 Toyota Land Cruiser Prado VX-L with full executive package, sun roof, cool box, 360-degree cameras, multi-terrain select, and custom alloy wheels. Customs duty fully cleared.',
    features: [
      '360-Degree Surround Camera',
      'Power Sunroof',
      'Center Console Cool Box',
      '3rd Row Fold-Flat Seats',
      'Leather Interior with Seat Heating',
      'Push Button Start & Smart Key',
      'JBL Premium Audio System',
      'Roof Rails & Side Steps',
      'Customs Duty Paid'
    ],
    images: [
      'https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    isAvailable: true,
    dateAdded: '2026-02-01',
    isPlaceholder: true
  },
  {
    id: 'yy-veh-002',
    make: 'Lexus',
    model: 'RX 350 F-Sport',
    year: 2020,
    category: 'SUV',
    condition: 'Foreign Used / Tokunbo',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: '42,000 km',
    engine: '3.5L V6 24V',
    exteriorColor: 'Caviar Black Metallic',
    interiorColor: 'Rioja Red / Black Leather',
    drivetrain: 'AWD',
    description: 'Immaculate Lexus RX 350 F-Sport featuring iconic spindle grille, panoramic sunroof, Mark Levinson audio, head-up display, blind spot monitor, and power rear tailgate. Direct imports from North America.',
    features: [
      'F-Sport Sport Suspension',
      'Panoramic Glass Sunroof',
      'Mark Levinson 15-Speaker Surround Sound',
      'Heated & Ventilated Front Seats',
      'Head-Up Display (HUD)',
      'Blind Spot Monitor with Rear Cross Traffic',
      'Power Hands-Free Liftgate',
      'Apple CarPlay & Android Auto'
    ],
    images: [
      'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    isAvailable: true,
    dateAdded: '2026-02-05',
    isPlaceholder: true
  },
  {
    id: 'yy-veh-003',
    make: 'Mercedes-Benz',
    model: 'GLE 450 4MATIC',
    year: 2021,
    category: 'Luxury',
    condition: 'Foreign Used / Tokunbo',
    transmission: 'Automatic',
    fuelType: 'Hybrid',
    mileage: '35,000 km',
    engine: '3.0L Turbo Inline-6 EQ Boost',
    exteriorColor: 'Obsidian Black',
    interiorColor: 'Macchiato Beige Nappa Leather',
    drivetrain: '4MATIC AWD',
    description: 'Top-of-the-range Mercedes-Benz GLE 450 equipped with MBUX dual widescreen displays, Burmester surround sound system, ambient interior lighting (64 colors), air suspension, and AMG Line styling package.',
    features: [
      'MBUX Dual 12.3-inch Displays',
      'Burmester Premium Audio System',
      '64-Color LED Ambient Lighting',
      'AIRMATIC Adaptive Air Suspension',
      'Panoramic Sliding Sunroof',
      'AMG Line Exterior Body Styling',
      'Wireless Phone Charging',
      'Active Distance Assist DISTRONIC'
    ],
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    isAvailable: true,
    dateAdded: '2026-02-08',
    isPlaceholder: true
  },
  {
    id: 'yy-veh-004',
    make: 'Toyota',
    model: 'Camry XSE V6',
    year: 2020,
    category: 'Sedan',
    condition: 'Foreign Used / Tokunbo',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: '49,000 km',
    engine: '3.5L V6 DOHC',
    exteriorColor: 'Wind Chill Pearl / Black Roof',
    interiorColor: 'Cockpit Red Leather',
    drivetrain: 'FWD',
    description: 'Sporty and elegant 2020 Toyota Camry XSE with two-tone exterior, panoramic glass roof, quad exhaust tips, paddle shifters, and Toyota Safety Sense 2.5+. Smooth performance and exceptional durability.',
    features: [
      'Two-Tone Midnight Black Roof Option',
      'Cockpit Red Sport Leather Seats',
      'Panoramic Glass Roof with Power Tilt',
      'Dual Exhaust with Quad Chrome Tips',
      'JBL 9-Speaker Audio System',
      '19-Inch Machined Finish Alloy Wheels',
      'Lane Departure Alert & Radar Cruise'
    ],
    images: [
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: false,
    isAvailable: true,
    dateAdded: '2026-01-20',
    isPlaceholder: true
  },
  {
    id: 'yy-veh-005',
    make: 'Toyota',
    model: 'Hilux Adventure 4x4 Double Cab',
    year: 2022,
    category: 'Truck / Pickup',
    condition: 'Foreign Used / Tokunbo',
    transmission: 'Automatic',
    fuelType: 'Diesel',
    mileage: '28,000 km',
    engine: '2.8L Turbocharged 4-Cylinder Diesel',
    exteriorColor: 'Oxide Bronze Metallic',
    interiorColor: 'Black Heavy Duty Leather',
    drivetrain: 'Switchable 4WD',
    description: 'Heavy duty Toyota Hilux Adventure built for tough Nigerian terrains and corporate logistics. Comes with rear bed liner, tow hook, LED headlights, climate control, and high ground clearance.',
    features: [
      '2.8L Turbo Diesel High Torque Engine',
      'Heavy-Duty Suspension & Underbody Guard',
      'Rugged Bed Liner & Tow Hitch Assembly',
      'Automatic Dual-Zone Climate Control',
      'Touchscreen Infotainment with Bluetooth',
      'Rear Differential Lock & Hill Descent',
      '18-Inch Alloy Off-Road Wheels'
    ],
    images: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    isAvailable: true,
    dateAdded: '2026-02-02',
    isPlaceholder: true
  },
  {
    id: 'yy-veh-006',
    make: 'Honda',
    model: 'Accord Touring 2.0T',
    year: 2019,
    category: 'Sedan',
    condition: 'Foreign Used / Tokunbo',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: '54,000 km',
    engine: '2.0L Turbocharged 4-Cylinder',
    exteriorColor: 'Modern Steel Metallic',
    interiorColor: 'Black Perforated Leather',
    drivetrain: 'FWD',
    description: 'High performance Honda Accord Touring featuring powerful 2.0L Turbo engine paired with 10-speed automatic transmission, adaptive damper system, wireless phone charger, and heads-up display.',
    features: [
      '2.0L VTEC Turbocharged Powerplant',
      '10-Speed Automatic Transmission',
      'Adaptive Damper Suspension System',
      'Heated & Ventilated Front Leather Seats',
      'Wireless Phone Charging Pad',
      'Heads-Up Display (HUD)',
      'Honda Sensing Safety Suite'
    ],
    images: [
      'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: false,
    isAvailable: true,
    dateAdded: '2026-01-28',
    isPlaceholder: true
  },
  {
    id: 'yy-veh-007',
    make: 'Land Rover',
    model: 'Range Rover Vogue Autobiography',
    year: 2020,
    category: 'Luxury',
    condition: 'Foreign Used / Tokunbo',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: '39,000 km',
    engine: '5.0L Supercharged V8',
    exteriorColor: 'Carpathian Grey Metallic',
    interiorColor: 'Ebony / Ivory Executive Leather',
    drivetrain: 'Permanent 4WD',
    description: 'Ultimate executive luxury SUV. Range Rover Vogue Autobiography featuring massaged executive seating, Meridian 1700W Surround Sound, soft close doors, deployable side steps, and air suspension.',
    features: [
      'Hot Stone Massage Front & Rear Seats',
      'Meridian 29-Speaker Signature Sound',
      'Soft-Close Automatic Power Doors',
      'Power Deployable Side Steps',
      'Panoramic Sliding Roof with Gesture Blind',
      'Rear Seat Entertainment Screens',
      'Pixel-Laser LED Headlights'
    ],
    images: [
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    isAvailable: true,
    dateAdded: '2026-02-09',
    isPlaceholder: true
  },
  {
    id: 'yy-veh-008',
    make: 'Hyundai',
    model: 'Elantra Limited',
    year: 2021,
    category: 'Sedan',
    condition: 'Foreign Used / Tokunbo',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: '36,000 km',
    engine: '2.0L 4-Cylinder DOHC',
    exteriorColor: 'Intense Blue Metallic',
    interiorColor: 'Melange Gray Leatherette',
    drivetrain: 'FWD',
    description: 'Futuristic Parametric Dynamics styling, fuel-efficient 2.0L engine, dual 10.25-inch infotainment screen, Bose audio system, ambient interior lighting, and blind-spot collision avoidance.',
    features: [
      'Dual 10.25-inch Digital Instrument Cluster',
      'Bose 8-Speaker Premium Sound System',
      'Wireless Apple CarPlay & Android Auto',
      'Smart Trunk Auto Open',
      'Fuel Efficient Eco & Sport Modes',
      'Full LED Headlamps & Taillights'
    ],
    images: [
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: false,
    isAvailable: true,
    dateAdded: '2026-01-15',
    isPlaceholder: true
  },
  {
    id: 'yy-veh-009',
    make: 'Ford',
    model: 'F-150 Lariat FX4 4x4',
    year: 2020,
    category: 'Truck / Pickup',
    condition: 'Foreign Used / Tokunbo',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: '46,000 km',
    engine: '3.5L V6 EcoBoost Turbo',
    exteriorColor: 'Agate Black Metallic',
    interiorColor: 'Black Leather Trimmed',
    drivetrain: '4WD with FX4 Off-Road Package',
    description: 'Heavy duty Ford F-150 Lariat equipped with FX4 off-road package, EcoBoost V6 engine, twin-panel moonroof, Bang & Olufsen sound system, remote tailgate release, and spray-in bedliner.',
    features: [
      '3.5L EcoBoost High Torque Engine',
      'FX4 Off-Road Package with Skid Plates',
      'Twin-Panel Panoramic Power Moonroof',
      'B&O Sound System by Bang & Olufsen',
      'Power Deployable Running Boards',
      '360-Degree Camera Package'
    ],
    images: [
      'https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: false,
    isAvailable: true,
    dateAdded: '2026-01-18',
    isPlaceholder: true
  },
  {
    id: 'yy-veh-010',
    make: 'Lexus',
    model: 'ES 350 Ultra Luxury',
    year: 2018,
    category: 'Sedan',
    condition: 'Nigerian Used',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: '68,000 km',
    engine: '3.5L V6 24V DOHC',
    exteriorColor: 'Atomic Silver',
    interiorColor: 'Parchment Leather / Bamboo Trim',
    drivetrain: 'FWD',
    description: 'Very clean Nigerian used Lexus ES 350 Ultra Luxury edition. Well maintained in Kaduna with full service history. Ultra quiet cabin, semi-aniline leather, rear sunshade, and Mark Levinson sound.',
    features: [
      'Semi-Aniline Premium Leather',
      'Handcrafted Matte Bamboo Wood Trim',
      'Power Rear Sunshade & Manual Door Shades',
      'Ultra Quiet Acoustic Double Glass Windowing',
      'Panoramic Sunroof',
      'Well-Maintained local history in Kaduna'
    ],
    images: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: false,
    isAvailable: true,
    dateAdded: '2026-01-10',
    isPlaceholder: true
  }
];

export const PLACEHOLDER_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    title: 'Customer Review',
    quote: 'A great place to start when looking for a vehicle in Kaduna. The team was helpful and easy to communicate with.',
    rating: 5,
    isPlaceholder: true
  },
  {
    id: 'test-2',
    title: 'Customer Review',
    quote: 'The vehicle enquiry process was straightforward and convenient.',
    rating: 5,
    isPlaceholder: true
  },
  {
    id: 'test-3',
    title: 'Customer Review',
    quote: 'Good selection of vehicles and convenient location.',
    rating: 5,
    isPlaceholder: true
  }
];
