import { Product, Review, PromoCode } from '../types';

export const PROMO_CODES: PromoCode[] = [
  { code: 'AURA10', discountPercentage: 10, description: '10% off for gadget enthusiasts' },
  { code: 'AUDIOPRO', discountPercentage: 15, description: '15% off headphones & wireless air buds', minSpend: 200 },
  { code: 'DESKSET', discountPercentage: 20, description: '20% off precision keyboards & mice bundles', minSpend: 300 },
];

export const MOCK_PRODUCTS: Product[] = [
  // -------------------------------------------------------------
  // HEADPHONES
  // -------------------------------------------------------------
  {
    id: 'aura-studio-master-anc',
    name: 'Aura Studio Master ANC',
    tagline: 'Planar magnetic acoustic purity. Studio-grade silence.',
    description: 'Forged in lightweight aerospace aluminum with breathable memory-foam magnetic ear cushions. Features custom 45mm planar magnetic drivers, adaptive hybrid active noise cancellation, and bit-perfect lossless audio playback over USB-C or Bluetooth 5.4 LDAC.',
    price: 499,
    discountPrice: 449,
    category: 'headphones',
    brand: 'Aura Acoustics',
    rating: 4.9,
    reviewCount: 384,
    images: [
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1200&q=85'
    ],
    colors: [
      { name: 'Space Obsidian', hex: '#1C1D1F', imageIndex: 0 },
      { name: 'Silver Matte', hex: '#E2E4E6', imageIndex: 1 },
      { name: 'Desert Starlight', hex: '#C4B097', imageIndex: 2 }
    ],
    specs: {
      'Driver Type': '45mm Planar Magnetic with Neodymium N52 Magnets',
      'Frequency Response': '5Hz – 50,000Hz (Hi-Res Certified)',
      'Active Noise Cancellation': 'Hybrid 8-Mic ANC with Real-Time Transparency Mode',
      'Battery Life': '42 hours (ANC On), 55 hours (ANC Off), 15-min quick charge for 6 hours',
      'Codecs': 'LDAC, aptX Adaptive, AAC, SBC, Bit-perfect Lossless USB-C Audio',
      'Weight': '340g balanced ergonomic distribution with knit-mesh canopy'
    },
    highlights: [
      'Ultra-thin planar magnetic diaphragm with zero harmonic distortion',
      'Personalized Spatial Audio with dynamic head tracking',
      'Replaceable magnetic lambskin & cooling gel ear pads',
      'Simultaneous multi-point Bluetooth connection for phone and laptop'
    ],
    inStock: true,
    stockCount: 54,
    isHero: true,
    isFeatured: true,
    isNew: true,
    tags: ['Flagship', 'Planar Magnetic', 'ANC', 'Hi-Res Audio'],
    bundleAccessories: ['aura-hifi-dac-amp', 'aura-magpower-charging-dock'],
    warrantyOptions: [
      { name: 'AuraCare+ Audio 2-Year Coverage', price: 59, duration: '2 Years' },
      { name: 'AuraCare+ Lifetime Battery Replacement', price: 89, duration: '3 Years' }
    ]
  },
  {
    id: 'aura-soundscape-open-ref',
    name: 'Aura OpenAcoustic Reference',
    tagline: 'Open-back audiophile masterpiece. Organic holographic soundstage.',
    description: 'Engineered for mixing engineers, mastering studios, and purist audiophiles. Features open honeycomb acoustic grilles, genuine solid walnut earcups, silver-plated oxygen-free copper cabling, and 50mm dynamic biocellulose transducers.',
    price: 649,
    category: 'headphones',
    brand: 'Aura Acoustics',
    rating: 5.0,
    reviewCount: 142,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1200&q=85'
    ],
    colors: [
      { name: 'American Walnut', hex: '#5C3826', imageIndex: 0 },
      { name: 'Nordic Ash', hex: '#8B7355', imageIndex: 1 }
    ],
    specs: {
      'Transducer': '50mm Free-Edge Biocellulose Dynamic Drivers',
      'Impedance': '80 Ohms (Easy to drive with standard DACs or amps)',
      'Acoustic Design': 'Open-back diffused soundstage architecture',
      'Cabling': 'Detachable 3m Silver-Plated OFC Cable with 4.4mm Balanced & 6.35mm gold adapter',
      'THD': '< 0.05% @ 1kHz, 100dB SPL'
    },
    highlights: [
      'Handcrafted FSC-certified solid walnut acoustic chambers',
      'Zero cavity resonance for laser-precise instrument separation',
      'Velour memory-foam ear cushions engineered for zero pressure fatigue'
    ],
    inStock: true,
    stockCount: 22,
    isFeatured: true,
    tags: ['Open-Back', 'Audiophile', 'Walnut Wood', 'Reference'],
    bundleAccessories: ['aura-hifi-dac-amp'],
    warrantyOptions: [
      { name: 'AuraCare Studio 3-Year Protection', price: 79, duration: '3 Years' }
    ]
  },

  // -------------------------------------------------------------
  // AIR BUDS / EARBUDS
  // -------------------------------------------------------------
  {
    id: 'aura-pods-pro-2',
    name: 'AuraPods Pro 2 Spatial',
    tagline: 'Next-gen ANC. MagSafe charging. Spatial sound redefined.',
    description: 'Featuring the custom H2 silicon acoustic processor, active noise cancellation that cancels up to 2x more ambient rumble, adaptive audio that dynamically blends transparency and noise reduction, and capacitive swipe volume stems.',
    price: 249,
    discountPrice: 219,
    category: 'earbuds',
    brand: 'Aura Audio',
    rating: 4.9,
    reviewCount: 720,
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?auto=format&fit=crop&w=1200&q=85'
    ],
    colors: [
      { name: 'Gloss White', hex: '#FFFFFF', imageIndex: 0 },
      { name: 'Stealth Matte Black', hex: '#222224', imageIndex: 1 }
    ],
    specs: {
      'Silicon': 'Custom H2 Audio Processor with 48kHz computation',
      'ANC Rating': 'Up to -42dB active background attenuation',
      'Battery': '6 hours listening per charge (30 hours total with MagSafe Case)',
      'Charging': 'MagSafe, Qi wireless, Apple Watch charger, and USB-C',
      'Water Resistance': 'IP54 dust, sweat, and water resistant (Earbuds & Case)',
      'Microphones': 'Dual beamforming microphones with acoustic mesh'
    },
    highlights: [
      'Personalized Spatial Audio with dynamic head position tracking',
      'Touch stem controls with slide gesture for precise volume control',
      'Find My precision tracking speaker embedded in charging case',
      'Conversation Awareness auto-lowers volume when speaking'
    ],
    inStock: true,
    stockCount: 110,
    isHero: true,
    isFeatured: true,
    isNew: true,
    tags: ['Bestseller', 'MagSafe', 'Spatial Audio', 'H2 Chip'],
    bundleAccessories: ['aura-magpower-charging-dock', 'aura-watch-ultra-2'],
    warrantyOptions: [
      { name: 'AuraCare+ Pods 2-Year Express Replacement', price: 29, duration: '2 Years' }
    ]
  },
  {
    id: 'aura-airbuds-studio-free',
    name: 'Aura AirBuds Studio Free (Hi-Res)',
    tagline: 'Stemless ergonomic purity. Dual-driver balanced armature.',
    description: 'Compact flush-in-ear true wireless earbuds engineered with Knowles dual balanced armature drivers and 10mm dynamic bass woofers. Features LDAC 990kbps wireless audio, bone-conduction voice pickups for wind cancellation, and rapid Qi fast charging.',
    price: 189,
    discountPrice: 159,
    category: 'earbuds',
    brand: 'Aura Audio',
    rating: 4.8,
    reviewCount: 290,
    images: [
      'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=1200&q=85'
    ],
    colors: [
      { name: 'Titanium Graphite', hex: '#38383A', imageIndex: 0 },
      { name: 'Sand Dune', hex: '#D8C9B9', imageIndex: 1 }
    ],
    specs: {
      'Acoustic Structure': 'Hybrid Knowles Dual Armature + 10mm Liquid Crystal Polymer Woofer',
      'Wireless Codec': 'Sony LDAC, LHDC 5.0, AAC, SBC',
      'Battery': '8.5 hours continuous (34 hours with charging case)',
      'Water Rating': 'IPX7 full water immersion rating',
      'Latency': 'Ultra-low 38ms Gaming & Video Mode'
    },
    highlights: [
      'Flush ergonomic profile that never protrudes outside the ear canal',
      'Bone conduction sensor filters out hurricane-level wind noise on calls',
      'Full parametric EQ control via Aura Studio companion app'
    ],
    inStock: true,
    stockCount: 65,
    isFeatured: true,
    tags: ['Stemless', 'Dual-Driver', 'LDAC', 'IPX7 Waterproof'],
    bundleAccessories: ['aura-magpower-charging-dock']
  },
  {
    id: 'aura-flow-sport-buds',
    name: 'Aura Flow Sport Secure-Hook Buds',
    tagline: 'Unshakable titanium ear-hook grip. Built-in optical pulse sensor.',
    description: 'Designed for marathon runners, gym athletes, and high-intensity workouts. Adjustable memory-titanium ear hooks lock effortlessly in place. Features heart rate tracking during workouts, awareness pass-through, and sweat-defying nanocoating.',
    price: 179,
    category: 'earbuds',
    brand: 'Aura Sport',
    rating: 4.7,
    reviewCount: 165,
    images: [
      'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1200&q=85'
    ],
    colors: [
      { name: 'Electric Volt', hex: '#D4E157', imageIndex: 0 },
      { name: 'Deep Midnight', hex: '#191B20', imageIndex: 1 }
    ],
    specs: {
      'Design': 'Moldable memory-titanium ear hooks with soft silicone grip',
      'Sensors': 'Infrared optical heart-rate & cadence sensor',
      'Battery': '11 hours playtime (40 hours with protective zippered case)',
      'Water Resistance': 'IP68 sweat and dustproof submersible'
    },
    highlights: [
      'Zero-slip fit during sprinting, HIIT, and gymnastics',
      'Syncs heart-rate telemetry directly with Aura Watch & Apple Fitness',
      'Tactile physical buttons that work reliably with sweaty hands or gloves'
    ],
    inStock: true,
    stockCount: 48,
    tags: ['Sports', 'Ear-Hook', 'Heart-Rate Sensor', 'IP68'],
    bundleAccessories: ['aura-watch-ultra-2']
  },

  // -------------------------------------------------------------
  // MICE & TRACKPADS
  // -------------------------------------------------------------
  {
    id: 'aura-precision-ergo-mouse',
    name: 'Aura Precision Ergo 3D Master Mouse',
    tagline: '57° natural handshake posture. MagSpeed electromagnetic scroll.',
    description: 'Meticulously sculpted to align your wrist and forearm in a strain-free ergonomic posture. Equipped with MagSpeed electromagnetic scrolling that flies through 1,000 lines a second with whisper-quiet clicks, 8,000 DPI Darkfield glass tracking, and seamless 3-device switching.',
    price: 129,
    discountPrice: 109,
    category: 'mice',
    brand: 'Aura Precision',
    rating: 4.9,
    reviewCount: 450,
    images: [
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=1200&q=85'
    ],
    colors: [
      { name: 'Space Gray', hex: '#3E4044', imageIndex: 0 },
      { name: 'Pale Starlight', hex: '#E6E4E0', imageIndex: 1 },
      { name: 'Matte Graphite', hex: '#1E1E20', imageIndex: 2 }
    ],
    specs: {
      'Sensor': 'Darkfield Laser Optical Sensor (200 – 8000 DPI, tracks on glass)',
      'Scroll Wheel': 'Machined aluminum MagSpeed with SmartShift auto-clutch',
      'Battery': 'Rechargeable 500mAh Li-Po (Up to 70 days per charge; 1 min gives 3 hrs)',
      'Buttons': '7 programmable buttons including thumb gesture rocker and horizontal wheel',
      'Connectivity': 'Bluetooth Low Energy & 2.4GHz Aura Bolt USB receiver',
      'Ergonomics': '57° scientifically validated vertical biomechanical tilt angle'
    },
    highlights: [
      'Reduces muscle strain by 10% compared to standard flat mice',
      'Tracks flawlessly on any surface, including high-gloss transparent glass tables',
      'Cross-computer Flow: copy files and text between Mac & Windows instantly'
    ],
    inStock: true,
    stockCount: 84,
    isHero: true,
    isFeatured: true,
    tags: ['Ergonomic', 'MagSpeed', 'Quiet Click', 'Productivity'],
    bundleAccessories: ['aura-tactile-pro-keyboard', 'aura-halo-desk-lightbar'],
    warrantyOptions: [
      { name: 'AuraCare Peripheral 2-Year Plan', price: 19, duration: '2 Years' }
    ]
  },
  {
    id: 'aura-apex-ultralight-mouse',
    name: 'Aura Apex Magnesium Ultralight 8KHz Mouse',
    tagline: '48 grams featherweight. 8,000Hz polling rate hyper-speed.',
    description: 'Engineered from CNC die-cast magnesium alloy exoskeleton for extreme structural rigidity without weight penalty. Driven by the 30,000 DPI optical sensor and 8000Hz wireless polling rate with zero motion delay and optical microswitches rated for 100M clicks.',
    price: 159,
    category: 'mice',
    brand: 'Aura Precision',
    rating: 4.9,
    reviewCount: 210,
    images: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1200&q=85'
    ],
    colors: [
      { name: 'Anodized Silver', hex: '#D6D8DC', imageIndex: 0 },
      { name: 'Cyber Black', hex: '#161617', imageIndex: 1 }
    ],
    specs: {
      'Weight': '48 grams ultra-lightweight magnesium alloy chassis',
      'Sensor': 'AuraFocus 30K Optical Sensor (30,000 DPI, 750 IPS, 70G acceleration)',
      'Polling Rate': 'True 8,000Hz Wireless & Wired (0.125ms click response)',
      'Switches': 'Gen-3 Optical Light Switches (Zero debounce delay, 100M clicks)',
      'Skates': '100% Virgin Grade PTFE rounded curve feet'
    },
    highlights: [
      'Zero flex magnesium web architecture for competitive precision',
      '8000Hz wireless dongle included in box for desktop lag elimination',
      'On-board profile memory storing DPI stages and lift-off distance'
    ],
    inStock: true,
    stockCount: 38,
    isFeatured: true,
    tags: ['Magnesium Alloy', '48g', '8KHz Polling', 'Gaming'],
    bundleAccessories: ['aura-tactile-pro-keyboard']
  },
  {
    id: 'aura-touch-glass-trackpad',
    name: 'Aura Touch Glass Studio Trackpad',
    tagline: 'Edge-to-edge sapphire frosted glass. Force Touch haptic engine.',
    description: 'An expansive glass surface crafted from chemically strengthened frosted sapphire glass. Equipped with four force sensors beneath each corner and a custom linear resonant actuator delivering authentic tactile click sensation everywhere.',
    price: 139,
    category: 'mice',
    brand: 'Aura Precision',
    rating: 4.8,
    reviewCount: 175,
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=1200&q=85'
    ],
    colors: [
      { name: 'Silver Aluminum', hex: '#E4E6EA', imageIndex: 0 },
      { name: 'Space Black', hex: '#202124', imageIndex: 1 }
    ],
    specs: {
      'Surface': 'Acid-etched frosted sapphire glass with anti-fingerprint oleophobic layer',
      'Actuator': 'Linear resonant haptic actuator with adjustable click intensity',
      'Battery': 'Rechargeable wireless battery lasting 6+ weeks on a charge',
      'Multi-Touch': 'Full gesture support (Pinch to zoom, Mission Control, App Expose, Swipe)'
    },
    highlights: [
      'Uniform click feel across 100% of the glass surface',
      'Zero angle wrist strain with ultra-low ergonomic 4-degree slope',
      'Pairs instantly via Bluetooth and auto-charges with USB-C braided cable'
    ],
    inStock: true,
    stockCount: 45,
    tags: ['Glass Trackpad', 'Force Touch', 'Haptic Click', 'Mac & PC'],
    bundleAccessories: ['aura-slimline-keyboard-touchid']
  },

  // -------------------------------------------------------------
  // KEYBOARDS
  // -------------------------------------------------------------
  {
    id: 'aura-tactile-pro-keyboard',
    name: 'Aura Tactile Pro 75% Gasket Keyboard',
    tagline: 'CNC aluminum chassis. Factory-lubed switches. Acoustic bliss.',
    description: 'Crafted from solid 6063 aerospace aluminum with an acoustic gasket-mount suspension system. Features sound-dampening IXPE foam, factory-lubed custom pre-lubed mechanical switches, hot-swappable PCB, double-shot PBT keycaps, and a smooth rotary multimedia knob.',
    price: 199,
    discountPrice: 179,
    category: 'keyboards',
    brand: 'Aura Keys',
    rating: 4.9,
    reviewCount: 520,
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=1200&q=85'
    ],
    colors: [
      { name: 'Space Obsidian', hex: '#1C1D1F', imageIndex: 0 },
      { name: 'Retro Cream / Silver', hex: '#EAE6DF', imageIndex: 1 },
      { name: 'Nordic Forest Green', hex: '#2F4F4F', imageIndex: 2 }
    ],
    specs: {
      'Form Factor': '75% Compact layout (84 keys + CNC Anodized Rotary Dial)',
      'Mounting': 'Poron Gasket Suspension with Polycarbonate Flex-Cut Plate',
      'Switches': 'Aura Marbled Linear (Factory-lubed Krytox 205g0) or Tactile Panda',
      'Hot-Swap': '5-Pin Universal Kailh Hot-Swappable PCB',
      'Keycaps': '1.5mm Thick Double-Shot PBT with Mac & Windows legends',
      'Battery & Connectivity': '4,000mAh Battery (300 hours with backlight off), Tri-mode 2.4G/BT5.2/USB-C'
    },
    highlights: [
      'Deep, satisfying "marbly" acoustic thock sound profile out of the box',
      'Fully customizable key remapping & RGB via open web configurator (VIA/QMK)',
      'Precision magnetic storage slot for 2.4GHz receiver under solid brass weight'
    ],
    inStock: true,
    stockCount: 62,
    isHero: true,
    isFeatured: true,
    isNew: true,
    tags: ['Gasket Mount', 'Hot-Swap', 'CNC Aluminum', 'Thock Acoustics'],
    bundleAccessories: ['aura-precision-ergo-mouse', 'aura-halo-desk-lightbar'],
    warrantyOptions: [
      { name: 'AuraCare Keyboard 2-Year Extended', price: 25, duration: '2 Years' }
    ]
  },
  {
    id: 'aura-slimline-keyboard-touchid',
    name: 'Aura Slimline Wireless Keyboard with Touch ID',
    tagline: '8.5mm thin aluminum profile. Biometric instant unlocking.',
    description: 'An ultra-slim wireless keyboard crafted from bead-blasted anodized aluminum with scissor-switch keys. Features a built-in Secure Enclave Touch ID fingerprint sensor, automatic smart ambient backlighting that lights up as hands approach, and multi-device fast toggling.',
    price: 169,
    category: 'keyboards',
    brand: 'Aura Keys',
    rating: 4.8,
    reviewCount: 310,
    images: [
      'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1200&q=85'
    ],
    colors: [
      { name: 'Silver Anodized', hex: '#DFE1E5', imageIndex: 0 },
      { name: 'Space Black', hex: '#1E1E22', imageIndex: 1 }
    ],
    specs: {
      'Profile': 'Ultra-low 8.5mm front height with 1.3mm scissor mechanism travel',
      'Biometrics': 'Hardware-isolated Touch ID optical fingerprint sensor',
      'Backlighting': 'Proximity-sensing white LED backlighting with ambient light sensor',
      'Battery': 'Rechargeable lithium battery lasting 2.5 months per single charge',
      'Compatibility': 'macOS, iPadOS, iOS, Windows 11'
    },
    highlights: [
      'Unlock your Mac, autofill passwords, and authorize Apple Pay with one touch',
      'Scissor switches tuned for whisper-silent typing in offices or libraries',
      'Dedicated emoji, dictation, and media playback control hotkeys'
    ],
    inStock: true,
    stockCount: 75,
    isFeatured: true,
    tags: ['Touch ID', 'Ultra Thin', 'Scissor Switch', 'Silent'],
    bundleAccessories: ['aura-touch-glass-trackpad', 'aura-precision-ergo-mouse']
  },
  {
    id: 'aura-split-ergo-keyboard',
    name: 'Aura Split Ergo Columnar Keyboard',
    tagline: 'Split ergonomic biomechanics. Dual OLED status displays.',
    description: 'Engineered for developers, writers, and ergonomic power users suffering from wrist pronation or RSI. Features independent split left and right halves with magnetic tenting stands (0° to 20°), columnar ortholinear key matrix, per-key RGB, and dual OLED live telemetry screens.',
    price: 269,
    discountPrice: 239,
    category: 'keyboards',
    brand: 'Aura Keys',
    rating: 5.0,
    reviewCount: 118,
    images: [
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1200&q=85'
    ],
    colors: [
      { name: 'Matte Charcoal', hex: '#2B2C2E', imageIndex: 0 },
      { name: 'Alabaster White', hex: '#F0F2F5', imageIndex: 1 }
    ],
    specs: {
      'Architecture': 'Independent split ergonomic halves with magnetic wireless link',
      'Layout': 'Columnar ortholinear 58-key thumb cluster matrix',
      'Tenting': 'Built-in adjustable magnetic tenting legs (5°, 10°, 15°, 20° angles)',
      'Displays': 'Dual 128x32 OLED screens displaying battery, layer, and WPM',
      'Switches': 'Gateron Low Profile Mechanical Hot-Swap Sockets'
    },
    highlights: [
      'Eliminates shoulder slouching and wrist strain permanently',
      'Dedicated 6-key thumb clusters replace awkward pinky reaching',
      'Stores 16 hardware layers with onboard memory'
    ],
    inStock: true,
    stockCount: 20,
    tags: ['Split Ergo', 'Columnar', 'OLED Screens', 'RSI Relief'],
    bundleAccessories: ['aura-precision-ergo-mouse']
  },

  // -------------------------------------------------------------
  // DIGITAL WATCHES & SMARTWATCHES
  // -------------------------------------------------------------
  {
    id: 'aura-watch-ultra-2',
    name: 'Aura Watch Ultra 2 Titanium',
    tagline: '49mm aerospace titanium case. 3,000 nits. 100m dive proof.',
    description: 'Forged from Grade 5 aerospace titanium with raised bezel edges to protect the flat sapphire crystal glass screen. Features a 3000-nit Always-On OLED display, dual-frequency L1/L5 precision GPS, depth gauge, water temperature sensor, ECG, and up to 72 hours battery life in Low Power mode.',
    price: 799,
    discountPrice: 749,
    category: 'watches',
    brand: 'Aura Timepieces',
    rating: 4.9,
    reviewCount: 610,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=1200&q=85'
    ],
    colors: [
      { name: 'Natural Titanium', hex: '#8C8D91', imageIndex: 0 },
      { name: 'Black DLC Titanium', hex: '#222326', imageIndex: 1 },
      { name: 'Ocean Orange Trail', hex: '#FF6F00', imageIndex: 2 }
    ],
    specs: {
      'Chassis': '49mm Grade 5 Aerospace Titanium with dual speakers & siren',
      'Display': 'Always-On Retina OLED, 3000 nits peak sunlight brightness, 1 nit night mode',
      'Durability': '100m Water Resistance, EN13319 scuba dive certified to 40m, MIL-STD 810H',
      'Battery': 'Up to 36 hours regular use, 72 hours low-power multi-day endurance',
      'GPS & Sensors': 'Dual-Frequency L1 & L5 GPS, ECG, SpO2, Skin Temp, Depth Sensor',
      'Emergency': '86-decibel audible emergency siren up to 180 meters'
    },
    highlights: [
      'Customizable Action Button in international safety orange for instant workout start',
      'Precision trail navigation with offline topographical contour maps',
      'Cellular 5G standalone connectivity for calls and streaming without a phone'
    ],
    inStock: true,
    stockCount: 44,
    isHero: true,
    isFeatured: true,
    isNew: true,
    tags: ['Titanium', 'Dive Certified', 'Dual GPS', '72h Battery'],
    bundleAccessories: ['aura-pods-pro-2', 'aura-magpower-charging-dock'],
    warrantyOptions: [
      { name: 'AuraCare+ Ultra Titanium 2-Year Extended', price: 99, duration: '2 Years' }
    ]
  },
  {
    id: 'aura-chrono-digital-classic',
    name: 'Aura Chrono Digital Classic Titanium',
    tagline: 'Retro-futuristic digital timepiece. Solar sapphire bezel.',
    description: 'A tribute to iconic 1980s digital watches reimagined with modern horological luxury. Built from a solid titanium block with an inverted high-contrast Memory-in-Pixel display, solar charging ring delivering 6-month autonomy, and luminescent electro-backlight.',
    price: 329,
    category: 'watches',
    brand: 'Aura Timepieces',
    rating: 4.8,
    reviewCount: 185,
    images: [
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=85'
    ],
    colors: [
      { name: 'Brushed Titanium', hex: '#9E9E9E', imageIndex: 0 },
      { name: 'PVD Gold Titanium', hex: '#D4AF37', imageIndex: 1 }
    ],
    specs: {
      'Case': 'Solid 40mm CNC milled titanium with integrated bracelet link',
      'Glass': 'Double-domed anti-reflective sapphire crystal',
      'Display': 'Sunlight-readable transflective Memory-in-Pixel dot matrix',
      'Power': 'Solar Eco-Charge ring (6+ months standby on full charge)',
      'Water Resistance': '200 meters / 20 ATM water resistance rating'
    },
    highlights: [
      'Dual timezone world time, 1/1000s stopwatch, 5 independent daily alarms',
      'Zero battery charging cords needed with perpetual ambient solar absorption',
      'Machined butterfly clasp with micro-adjustment tool included'
    ],
    inStock: true,
    stockCount: 30,
    isFeatured: true,
    tags: ['Digital Watch', 'Solar Powered', 'Retro', 'Titanium'],
    bundleAccessories: ['aura-magpower-charging-dock']
  },
  {
    id: 'aura-horizon-pulse-smartwatch',
    name: 'Aura Horizon Pulse Slim Health Watch',
    tagline: 'Ultra-thin 9.2mm casing. Comprehensive biometric wellness engine.',
    description: 'Sleek anodized aluminum fitness and health smartwatch with curved 3D sapphire glass. Tracks continuous heart rate variability, sleep stages, blood oxygen, daily recovery score, and seamlessly notifies you with gentle silent haptic taps.',
    price: 299,
    discountPrice: 269,
    category: 'watches',
    brand: 'Aura Timepieces',
    rating: 4.8,
    reviewCount: 340,
    images: [
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=85'
    ],
    colors: [
      { name: 'Midnight Starlight', hex: '#1E2024', imageIndex: 0 },
      { name: 'Silver Anodized', hex: '#ECEEF1', imageIndex: 1 },
      { name: 'Rose Gold', hex: '#B76E79', imageIndex: 2 }
    ],
    specs: {
      'Dimensions': '44mm x 9.2mm ultra-slim aluminum unibody',
      'Display': '1.85" Curved AMOLED (450 x 390, 1500 nits, 60Hz)',
      'Sensors': 'Optical PPG Heart Rate, SpO2, Skin Temp, Accelerometer, Barometer',
      'Battery': 'Up to 7 days continuous tracking on a single 45-minute charge'
    },
    highlights: [
      'Advanced sleep staging with recovery readiness score every morning',
      'Over 100 sports and fitness tracking modes with automatic workout detection',
      'Interchangeable quick-release magnetic Milanese loop bands'
    ],
    inStock: true,
    stockCount: 52,
    tags: ['Slim', 'AMOLED', 'Health & Sleep', '7-Day Battery'],
    bundleAccessories: ['aura-pods-pro-2', 'aura-smart-ring-pro']
  },

  // -------------------------------------------------------------
  // ELECTRONIC GADGETS & ACCESSORIES
  // -------------------------------------------------------------
  {
    id: 'aura-magpower-charging-dock',
    name: 'Aura MagPower 3-in-1 Aluminum Charging Dock',
    tagline: 'CNC machined solid aluminum. 25W Qi2 wireless fast power.',
    description: 'Machined from a single block of aerospace-grade aluminum. Simultaneously delivers fast 25W Qi2 wireless charging to your phone, 5W rapid charge to your smartwatch, and 5W to your wireless airbuds case with zero cable clutter.',
    price: 129,
    discountPrice: 99,
    category: 'gadgets',
    brand: 'Aura Power',
    rating: 4.9,
    reviewCount: 490,
    images: [
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1622445262464-84b14e0745b1?auto=format&fit=crop&w=1200&q=85'
    ],
    colors: [
      { name: 'Space Obsidian', hex: '#1C1D1F', imageIndex: 0 },
      { name: 'Silver Matte', hex: '#E5E7EB', imageIndex: 1 }
    ],
    specs: {
      'Power Delivery': 'Total 35W Output (25W Qi2 Phone + 5W Watch + 5W Pods Base)',
      'Material': 'Solid CNC Milled Aluminum with weighted 420g anti-slip base',
      'Included': '65W GaN USB-C Power Adapter + 1.8m Braided USB-C Cable',
      'Safety': 'Foreign object detection, thermal regulation, over-voltage protection'
    },
    highlights: [
      'Foldable travel design folds flat to slip into your bag',
      'Floating magnetic angle perfect for StandBy nightstand mode or FaceTime calls',
      'Heavy weighted base allows one-handed phone detachment without lifting dock'
    ],
    inStock: true,
    stockCount: 140,
    isFeatured: true,
    tags: ['Qi2 Fast Charge', 'MagSafe', '3-in-1', 'CNC Aluminum'],
    bundleAccessories: ['aura-watch-ultra-2', 'aura-pods-pro-2']
  },
  {
    id: 'aura-halo-desk-lightbar',
    name: 'Aura Halo Smart Asymmetric Desk Lightbar',
    tagline: 'Zero screen glare. CRI 98 eye protection. Wireless rotary dial.',
    description: 'Mounts effortlessly on curved or flat monitors without occupying any desk space. Features asymmetric optical lens engineering that illuminates your keyboard and desk without casting reflections on your screen. Includes a precision 2.4G wireless desktop aluminum control puck.',
    price: 119,
    category: 'gadgets',
    brand: 'Aura Studio',
    rating: 4.9,
    reviewCount: 280,
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1585792180666-f7347c490ee2?auto=format&fit=crop&w=1200&q=85'
    ],
    colors: [
      { name: 'Matte Space Gray', hex: '#2D2E32', imageIndex: 0 },
      { name: 'Silver Aluminum', hex: '#E2E4E8', imageIndex: 1 }
    ],
    specs: {
      'Illumination': 'Asymmetric 45° optical path, 900 Lux desk illuminance',
      'Color Rendering': 'Ra > 98 High Color Rendering Index for true-to-life colors',
      'Color Temp Range': '2700K (Warm Relax) to 6500K (Daylight Focus)',
      'Controller': 'Wireless tactile rotary dial with magnetic base and click toggle'
    },
    highlights: [
      'Patented counterweight clamp fits any monitor from 5mm to 55mm thickness',
      'Auto-dimming ambient sensor balances brightness to room lighting',
      'Rear soft halo ambient backlighting reduces ocular fatigue in dark rooms'
    ],
    inStock: true,
    stockCount: 80,
    isFeatured: true,
    tags: ['Eye Care', 'Zero Glare', 'Rotary Puck', 'Desk Setup'],
    bundleAccessories: ['aura-tactile-pro-keyboard', 'aura-precision-ergo-mouse']
  },
  {
    id: 'aura-stream-deck-console',
    name: 'Aura Studio Deck 15-Key LCD Controller',
    tagline: '15 customizable tactile LCD keys. Infinite macro automations.',
    description: 'The ultimate desktop command center for creators, programmers, audio mixers, and multitaskers. 15 brilliant color LCD tactile buttons trigger app actions, mute audio, toggle smart lights, launch code scripts, and display live CPU/stocks stats.',
    price: 169,
    discountPrice: 149,
    category: 'gadgets',
    brand: 'Aura Studio',
    rating: 4.8,
    reviewCount: 220,
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=1200&q=85'
    ],
    colors: [
      { name: 'Obsidian Black', hex: '#1B1C1E', imageIndex: 0 },
      { name: 'Arctic White', hex: '#F5F5F7', imageIndex: 1 }
    ],
    specs: {
      'Keys': '15 customizable full-color LCD tactile mechanical keys',
      'Stand': 'Magnetic 45-degree aluminum desktop stand with non-slip pad',
      'Interface': 'USB-C detachable braided cable (2m)',
      'Software': 'Aura Command Center plugin marketplace with 1,000+ app integrations'
    },
    highlights: [
      'Create dynamic smart profiles that auto-switch based on active application',
      'Nested folders give access to hundreds of actions with a single touch',
      'Supports live status widgets for Spotify, OBS, Twitch, Discord, and GitHub'
    ],
    inStock: true,
    stockCount: 50,
    tags: ['LCD Keys', 'Stream Deck', 'Macros', 'Desktop Setup'],
    bundleAccessories: ['aura-tactile-pro-keyboard']
  },
  {
    id: 'aura-hifi-dac-amp',
    name: 'Aura Ultra-Portable 32-Bit Hi-Fi DAC Amp',
    tagline: 'Dual ESS Sabre DAC chips. 32-bit/768kHz DSD512 studio sound.',
    description: 'Transform your phone, laptop, or tablet into a high-end audiophile powerhouse. Features dual ESS ES9038Q2M Sabre DACs, dual independent amplifiers, 4.4mm balanced and 3.5mm single-ended outputs, and lossless native DSD512 hardware decoding.',
    price: 149,
    category: 'gadgets',
    brand: 'Aura Acoustics',
    rating: 4.9,
    reviewCount: 130,
    images: [
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=85'
    ],
    colors: [
      { name: 'Gunmetal Anodized', hex: '#3B3D42', imageIndex: 0 },
      { name: 'Silver Chrome', hex: '#E1E3E6', imageIndex: 1 }
    ],
    specs: {
      'DAC': 'Dual ESS Sabre ES9038Q2M high-resolution processors',
      'Decoding': 'PCM up to 32-Bit / 768kHz, Native DSD512 hardware rendering',
      'Output Power': '560mW @ 32 Ohms (Balanced 4.4mm) / 280mW (3.5mm SE)',
      'Signal-to-Noise Ratio': '124dB SNR with < 0.0003% total harmonic distortion'
    },
    highlights: [
      'Drives hungry high-impedance open-back headphones with effortless headroom',
      'RGB sample-rate indicator glow indicates active lossless audio stream',
      'Ultra-compact CNC machined alloy thumb-drive form factor (weighs just 28g)'
    ],
    inStock: true,
    stockCount: 40,
    tags: ['Hi-Fi DAC', '32-Bit', 'Balanced 4.4mm', 'Lossless Audio'],
    bundleAccessories: ['aura-studio-master-anc', 'aura-soundscape-open-ref']
  },
  {
    id: 'aura-smart-ring-pro',
    name: 'Aura Smart Titanium Ring Pro',
    tagline: 'Aerospace Grade 5 titanium. Sleep, readiness, and contactless pay.',
    description: 'Crafted from solid Grade 5 medical titanium with seamless inner resin molding. Packed with dual photoplethysmography sensors, skin temperature thermometers, and 3D accelerometer to deliver clinical-grade sleep staging, recovery tracking, and NFC payments.',
    price: 299,
    category: 'gadgets',
    brand: 'Aura Bio',
    rating: 4.8,
    reviewCount: 245,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=1200&q=85'
    ],
    colors: [
      { name: 'Brushed Titanium', hex: '#8F9094', imageIndex: 0 },
      { name: 'Mirror Obsidian Black', hex: '#18181A', imageIndex: 1 },
      { name: 'Stealth Matte Gold', hex: '#C5A059', imageIndex: 2 }
    ],
    specs: {
      'Material': 'Grade 5 Aerospace Titanium with diamond-like carbon (DLC) coating',
      'Sensors': 'Green & Red PPG sensors, calibrated NTC body temperature sensor',
      'Weight': 'Between 4 to 6 grams depending on ring size (US Sizes 6 to 13)',
      'Battery': '7 days battery life with magnetic puck wireless charger (80-min full charge)',
      'Water Resistance': '100m water resistant (suitable for swimming & saunas)'
    },
    highlights: [
      'Zero subscription fee required for full detailed health analytics',
      'Continuous overnight blood oxygen and heart rate variability tracking',
      'Encrypted NFC tap-to-pay tokenization for instant transit and retail payment'
    ],
    inStock: true,
    stockCount: 58,
    isFeatured: true,
    tags: ['Smart Ring', 'Titanium', 'Sleep Staging', 'NFC Pay'],
    bundleAccessories: ['aura-watch-ultra-2', 'aura-magpower-charging-dock']
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'aura-studio-master-anc',
    userName: 'Alexander Vance',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: 'August 12, 2026',
    title: 'The planar magnetic drivers blow conventional headphones away',
    comment: 'The planar resolution is startling. Instruments in orchestral and jazz recordings are separated with surgical precision. The active noise cancellation on flights completely eliminates jet rumble without adding ear pressure.',
    verified: true,
    helpfulCount: 54
  },
  {
    id: 'rev-2',
    productId: 'aura-tactile-pro-keyboard',
    userName: 'Marcus Sterling',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: 'August 08, 2026',
    title: 'Best typing acoustic profile on the market',
    comment: 'The gasket mount and factory-lubed switches produce that deep, creamy "marbly thock" that usually requires hours of custom keyboard modding. The rotary volume knob is ultra smooth and the CNC aluminum weight feels indestructible.',
    verified: true,
    helpfulCount: 41
  },
  {
    id: 'rev-3',
    productId: 'aura-precision-ergo-mouse',
    userName: 'Dr. Elena Rostova',
    userAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: 'July 30, 2026',
    title: 'Cured my carpal tunnel symptoms within two weeks',
    comment: 'The 57-degree natural handshake posture completely relaxed my forearm tendon strain. The MagSpeed electromagnetic scroll wheel is brilliant—it scrolls through thousands of lines of code with zero friction and silent clicks.',
    verified: true,
    helpfulCount: 67
  },
  {
    id: 'rev-4',
    productId: 'aura-watch-ultra-2',
    userName: 'Liam Thorne',
    userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: 'August 03, 2026',
    title: 'Took this on a 5-day alpine climb, stunning endurance',
    comment: 'The 3,000-nit screen remained crystal clear in blinding glacial sunlight. The dual-frequency GPS tracked the exact ridge path through dense clouds, and the battery easily lasted through 4 days of tracking.',
    verified: true,
    helpfulCount: 38
  },
  {
    id: 'rev-5',
    productId: 'aura-pods-pro-2',
    userName: 'Sophia Laurent',
    userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: 'August 14, 2026',
    title: 'Spatial Audio with head tracking feels magical',
    comment: 'The transparency mode sounds so natural you forget you are wearing earbuds. The MagSafe case with the built-in speaker and lanyard loop makes it impossible to misplace.',
    verified: true,
    helpfulCount: 29
  }
];

export const CATEGORIES = [
  {
    id: 'headphones',
    name: 'Headphones',
    tagline: 'Planar Magnetic & Studio ANC.',
    description: 'Over-ear audiophile acoustic drivers, lossless USB-C audio, and active noise suppression.',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
    count: 2
  },
  {
    id: 'earbuds',
    name: 'Air Buds & Earbuds',
    tagline: 'True Wireless & Spatial Audio.',
    description: 'Next-gen ANC, MagSafe fast charging, dual armature drivers, and all-weather sport resistance.',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
    count: 3
  },
  {
    id: 'mice',
    name: 'Mice & Trackpads',
    tagline: '57° Ergonomics & 8KHz Speed.',
    description: 'Natural handshake vertical ergonomic mice, 48g magnesium gaming mice, and Force Touch glass pads.',
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80',
    count: 3
  },
  {
    id: 'keyboards',
    name: 'Keyboards',
    tagline: 'Gasket Acoustics & Touch ID.',
    description: 'CNC aluminum 75% mechanical keyboards, low-profile Touch ID wireless boards, and split columnar ergo setups.',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    count: 3
  },
  {
    id: 'watches',
    name: 'Digital & Smart Watches',
    tagline: 'Titanium Endurance & Health.',
    description: '49mm titanium dive-rated smartwatches, retro solar digital timepieces, and ultra-thin health trackers.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    count: 3
  },
  {
    id: 'gadgets',
    name: 'Electronic Gadgets',
    tagline: 'Qi2 Docks, LCD Decks & Smart Rings.',
    description: 'MagSafe 3-in-1 fast charging stations, studio LCD macro controllers, 32-bit DAC amplifiers, and smart titanium rings.',
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80',
    count: 5
  }
];
