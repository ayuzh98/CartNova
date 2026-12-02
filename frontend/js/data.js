/**
 * CartNova Phase 1 sample data.
 * Temporary frontend data until Spring Boot APIs are connected.
 */
const CartNovaData = {
  categories: [
    { id: 1, name: "Smartphones", description: "Everyday tech, made smarter", icon: "▣" },
    { id: 2, name: "Laptops", description: "Power for work and play", icon: "▱" },
    { id: 3, name: "Headphones & Audio", description: "Find your perfect sound", icon: "♫" },
    { id: 4, name: "Smartwatches", description: "A little more in sync", icon: "◷" },
    { id: 5, name: "Fashion", description: "Style for every day", icon: "◇" },
    { id: 6, name: "Home & Living", description: "Comfort, thoughtfully chosen", icon: "⌂" },
    { id: 7, name: "Accessories", description: "The finishing touches", icon: "✧" },
    { id: 8, name: "Gaming", description: "Level up your setup", icon: "⌑" }
  ],

  products: [
    {
      id: 1,
      name: "NovaBuds Pro Wireless Earbuds",
      categoryId: 1,
      price: 4999,
      discount: 20,
      rating: 4.6,
      stock: 42,
      image: "product-images/novabuds-pro-wireless-earbuds.jpg",
      description: "Immersive sound, active noise cancellation, and 28-hour battery life in a compact charging case.",
      featured: true,
      trending: true,
      createdAt: "2026-01-12"
    },
    {
      id: 2,
      name: "AeroBook 14 Ultrabook",
      categoryId: 1,
      price: 64999,
      discount: 12,
      rating: 4.8,
      stock: 18,
      image: "product-images/aerobook-14-ultrabook.jpg",
      description: "Lightweight productivity laptop with vivid display, fast SSD, and all-day battery.",
      featured: true,
      trending: false,
      createdAt: "2026-02-01"
    },
    {
      id: 3,
      name: "PulseFit Smartwatch X2",
      categoryId: 1,
      price: 8999,
      discount: 15,
      rating: 4.4,
      stock: 55,
      image: "product-images/pulsefit-smartwatch-x2.jpg",
      description: "Track workouts, heart rate, sleep, and notifications with a bright AMOLED screen.",
      featured: true,
      trending: true,
      createdAt: "2026-01-28"
    },
    {
      id: 4,
      name: "UrbanFlex Denim Jacket",
      categoryId: 2,
      price: 2499,
      discount: 25,
      rating: 4.3,
      stock: 70,
      image: "product-images/urbanflex-denim-jacket.jpg",
      description: "Classic denim jacket with a modern slim fit. Soft wash and durable stitching.",
      featured: false,
      trending: true,
      createdAt: "2025-12-18"
    },
    {
      id: 5,
      name: "Linen Breeze Summer Shirt",
      categoryId: 2,
      price: 1499,
      discount: 18,
      rating: 4.5,
      stock: 90,
      image: "product-images/linen-breeze-summer-shirt.jpg",
      description: "Breathable linen blend shirt designed for hot days and easy layering.",
      featured: true,
      trending: false,
      createdAt: "2026-03-02"
    },
    {
      id: 6,
      name: "NovaStride Running Shoes",
      categoryId: 2,
      price: 3499,
      discount: 22,
      rating: 4.7,
      stock: 60,
      image: "product-images/novastride-running-shoes.jpg",
      description: "Cushioned running shoes with responsive sole and breathable mesh upper.",
      featured: true,
      trending: true,
      createdAt: "2026-02-14"
    },
    {
      id: 7,
      name: "Ceramic Pour-Over Coffee Set",
      categoryId: 3,
      price: 1899,
      discount: 10,
      rating: 4.6,
      stock: 35,
      image: "product-images/ceramic-pour-over-coffee-set.jpg",
      description: "Minimal ceramic dripper and mug set for a calm morning brew ritual.",
      featured: false,
      trending: true,
      createdAt: "2026-01-05"
    },
    {
      id: 8,
      name: "CloudSoft Throw Blanket",
      categoryId: 3,
      price: 1299,
      discount: 30,
      rating: 4.4,
      stock: 80,
      image: "product-images/cloudsoft-throw-blanket.jpg",
      description: "Ultra-soft throw for couches and beds. Machine washable and lint-resistant.",
      featured: true,
      trending: false,
      createdAt: "2025-11-22"
    },
    {
      id: 9,
      name: "Nordic Desk Lamp",
      categoryId: 3,
      price: 2199,
      discount: 14,
      rating: 4.5,
      stock: 40,
      image: "product-images/nordic-desk-lamp.jpg",
      description: "Warm LED desk lamp with adjustable arm and matte finish.",
      featured: false,
      trending: true,
      createdAt: "2026-02-20"
    },
    {
      id: 10,
      name: "Atomic Habits (Paperback)",
      categoryId: 4,
      price: 499,
      discount: 20,
      rating: 4.9,
      stock: 120,
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80",
      description: "Practical guide to building better habits and breaking bad ones.",
      featured: true,
      trending: true,
      createdAt: "2025-10-10"
    },
    {
      id: 11,
      name: "Design of Everyday Things",
      categoryId: 4,
      price: 699,
      discount: 15,
      rating: 4.7,
      stock: 65,
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
      description: "A classic on human-centered design and product usability.",
      featured: false,
      trending: false,
      createdAt: "2025-09-15"
    },
    {
      id: 12,
      name: "Deep Work Notebook Set",
      categoryId: 4,
      price: 799,
      discount: 10,
      rating: 4.3,
      stock: 75,
      image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=800&q=80",
      description: "Ruled notebooks with thick paper, perfect for planning and journaling.",
      featured: false,
      trending: true,
      createdAt: "2026-01-19"
    },
    {
      id: 13,
      name: "Glow Serum Vitamin C",
      categoryId: 5,
      price: 999,
      discount: 25,
      rating: 4.4,
      stock: 95,
      image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=800&q=80",
      description: "Brightening vitamin C serum for everyday glow and even tone.",
      featured: true,
      trending: false,
      createdAt: "2026-02-08"
    },
    {
      id: 14,
      name: "HydraBoost Moisturizer",
      categoryId: 5,
      price: 849,
      discount: 18,
      rating: 4.5,
      stock: 110,
      image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=800&q=80",
      description: "Lightweight moisturizer with hyaluronic acid for lasting hydration.",
      featured: false,
      trending: true,
      createdAt: "2026-03-01"
    },
    {
      id: 15,
      name: "Silk Soft Hair Care Kit",
      categoryId: 5,
      price: 1599,
      discount: 20,
      rating: 4.2,
      stock: 48,
      image: "https://images.unsplash.com/photo-1522335789203-aabd6323c7b4?auto=format&fit=crop&w=800&q=80",
      description: "Shampoo and conditioner duo for soft, frizz-controlled hair.",
      featured: true,
      trending: false,
      createdAt: "2025-12-30"
    },
    {
      id: 16,
      name: "ProGrip Yoga Mat",
      categoryId: 6,
      price: 1299,
      discount: 16,
      rating: 4.6,
      stock: 85,
      image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=800&q=80",
      description: "Non-slip yoga mat with extra cushioning for home and studio sessions.",
      featured: true,
      trending: true,
      createdAt: "2026-01-25"
    },
    {
      id: 17,
      name: "Adjustable Dumbbell Pair",
      categoryId: 6,
      price: 4999,
      discount: 12,
      rating: 4.5,
      stock: 30,
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80",
      description: "Space-saving adjustable dumbbells for full-body strength training.",
      featured: false,
      trending: true,
      createdAt: "2026-02-11"
    },
    {
      id: 18,
      name: "TrailReady Hydration Bottle",
      categoryId: 6,
      price: 699,
      discount: 10,
      rating: 4.4,
      stock: 140,
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80",
      description: "Insulated stainless steel bottle that keeps drinks cold for 24 hours.",
      featured: false,
      trending: false,
      createdAt: "2025-11-05"
    },
    {
      id: 19,
      name: "NoiseCancel Over-Ear Headphones",
      categoryId: 1,
      price: 7999,
      discount: 28,
      rating: 4.7,
      stock: 27,
      image: "product-images/noisecancel-over-ear-headphones.jpg",
      description: "Premium over-ear headphones with deep bass and adaptive noise cancelling.",
      featured: true,
      trending: true,
      createdAt: "2026-03-05"
    },
    {
      id: 20,
      name: "Minimal Leather Crossbody Bag",
      categoryId: 2,
      price: 2799,
      discount: 17,
      rating: 4.3,
      stock: 52,
      image: "product-images/minimal-leather-crossbody-bag.jpg",
      description: "Compact everyday bag in genuine vegan leather with adjustable strap.",
      featured: false,
      trending: true,
      createdAt: "2026-02-26"
    },
    {
      id: 21,
      name: "Essential Oil Diffuser",
      categoryId: 3,
      price: 1599,
      discount: 21,
      rating: 4.4,
      stock: 44,
      image: "product-images/essential-oil-diffuser.jpg",
      description: "Ultrasonic aroma diffuser with soft ambient light and auto shut-off.",
      featured: true,
      trending: false,
      createdAt: "2026-01-08"
    },
    {
      id: 22,
      name: "Beginner Strength Training Guide",
      categoryId: 4,
      price: 399,
      discount: 5,
      rating: 4.1,
      stock: 100,
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=800&q=80",
      description: "Illustrated beginner guide for safe and effective home workouts.",
      featured: false,
      trending: false,
      createdAt: "2025-08-20"
    }
  ],

  reviews: [
    { id: 1, productId: 1, user: "Ananya R.", rating: 5, comment: "Crystal clear sound and great battery. Worth every rupee.", createdAt: "2026-02-12" },
    { id: 2, productId: 1, user: "Rahul M.", rating: 4, comment: "Comfortable fit. ANC is solid for commuting.", createdAt: "2026-02-20" },
    { id: 3, productId: 6, user: "Priya S.", rating: 5, comment: "Super light and cushiony. Perfect for daily runs.", createdAt: "2026-03-01" },
    { id: 4, productId: 10, user: "Dev K.", rating: 5, comment: "Practical and motivating. Already seeing results.", createdAt: "2026-01-18" },
    { id: 5, productId: 19, user: "Meera T.", rating: 5, comment: "Noise cancelling is excellent. Feels premium.", createdAt: "2026-03-08" }
  ],

  testimonials: [
    { name: "Sneha P.", text: "CartNova made my weekend shopping effortless. Fast delivery and clean UI.", rating: 5 },
    { name: "Arjun V.", text: "Great prices and trustworthy checkout. My go-to student store.", rating: 5 },
    { name: "Ishita N.", text: "Love the product filters and how easy it is to track orders.", rating: 4 },
    { name: "Kabir L.", text: "Premium feel without the premium drama. Highly recommend.", rating: 5 }
  ]
};

const originalCatalog = CartNovaData.products;
const retainedProductIds = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 19, 20, 21]);
const retainedCategoryIds = {
  1: 3,
  2: 2,
  3: 4,
  4: 5,
  5: 5,
  6: 5,
  7: 6,
  8: 6,
  9: 6,
  19: 3,
  20: 5,
  21: 6
};
const retainedBrands = {
  1: "NovaSound",
  2: "Aero",
  3: "PulseFit",
  4: "UrbanFlex",
  5: "Thread & Co.",
  6: "NovaStride",
  7: "Clay & Co.",
  8: "CozyNest",
  9: "Nordic Living",
  19: "NoiseCancel",
  20: "UrbanCraft",
  21: "AromaNest"
};
const categoryTags = {
  1: ["smartphone", "5g", "mobile"],
  2: ["laptop", "computing", "work"],
  3: ["audio", "wireless", "sound"],
  4: ["smartwatch", "wearable", "fitness"],
  5: ["fashion", "everyday", "style"],
  6: ["home", "living", "comfort"],
  7: ["accessory", "everyday", "essential"],
  8: ["gaming", "gaming setup", "entertainment"]
};
const imageUrl = (photoId) =>
  photoId.startsWith("product-images/")
    ? photoId
    : `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=800&q=80`;
const additionalCatalogRows = [
  [1, "Aether One 5G", "Aether", 54999, 14, 4.7, 34, "product-images/aether-one-5g.jpg", "A vivid AMOLED display, all-day battery, and a crisp triple-camera system in a slim 5G phone.", 842, true, true],
  [1, "PixelSpring 9", "PixelSpring", 42999, 10, 4.6, 28, "product-images/pixelspring-9.jpg", "Capture natural detail with intelligent image processing, clean software, and dependable fast charging.", 615, true, true],
  [1, "NovaCore S Ultra", "NovaCore", 78999, 18, 4.8, 16, "product-images/novacore-s-ultra.jpg", "A premium 120Hz display, powerful processor, and versatile cameras built for demanding days.", 492, true, false],
  [1, "Orbit Edge 5G", "Orbit", 31999, 12, 4.4, 42, "product-images/orbit-edge-5g.jpg", "Lightweight 5G performance with a bright screen, stereo sound, and a long-lasting battery.", 378, false, true],
  [1, "Zenith Flip Lite", "Zenith", 69999, 8, 4.5, 11, "product-images/zenith-flip-lite.jpg", "A compact foldable design with a useful cover screen and pocket-friendly portability.", 226, true, false],
  [1, "Mira 12 Pro", "Mira", 38999, 16, 4.6, 25, "product-images/mira-12-pro.jpg", "A sharp portrait camera and smooth high-refresh display make everyday moments look their best.", 591, false, true],
  [1, "Terra Max 5G", "Terra", 27999, 20, 4.3, 51, "product-images/terra-max-5g.jpg", "A sturdy everyday phone with 5G connectivity, ample storage, and a bright outdoor display.", 314, false, false],
  [1, "Lumen Pro Compact", "Lumen", 45999, 11, 4.5, 19, "product-images/lumen-pro-compact.jpg", "Flagship-inspired imaging and smooth performance in a comfortable one-hand size.", 437, true, true],
  [1, "Aether One Lite", "Aether", 19999, 15, 4.2, 63, "product-images/aether-one-lite.jpg", "A responsive, reliable phone with a generous screen and storage for daily essentials.", 288, false, false],
  [1, "Orbit Note 5G", "Orbit", 23999, 9, 4.3, 47, "product-images/orbit-note-5g.jpg", "A large display, versatile camera, and fast 5G connection for work and entertainment.", 352, false, true],

  [2, "AeroBook Air 13", "Aero", 74999, 12, 4.8, 17, "product-images/aerobook-air-13.jpg", "A light aluminum notebook with a bright 13-inch display and quiet all-day productivity.", 568, true, true],
  [2, "AeroBook Studio 16", "Aero", 119999, 10, 4.7, 9, "product-images/aerobook-studio-16.jpg", "A color-accurate screen and fast graphics make creative work feel effortless.", 318, true, false],
  [2, "ByteCraft Swift 14", "ByteCraft", 58999, 15, 4.5, 24, "product-images/bytecraft-swift-14.jpg", "A portable 14-inch workhorse with a responsive keyboard and quick solid-state storage.", 406, false, true],
  [2, "Northstar Flex 2-in-1", "Northstar", 82999, 13, 4.6, 13, "product-images/northstar-flex-2-in-1.jpg", "Switch from laptop to tablet with a flexible hinge, touch display, and pen support.", 291, true, false],
  [2, "PixelForge Creator 15", "PixelForge", 139999, 8, 4.8, 7, "product-images/pixelforge-creator-15.jpg", "Built for demanding edits with a high-resolution panel, ample memory, and discrete graphics.", 173, true, true],
  [2, "AeroBook Go 14", "Aero", 46999, 18, 4.4, 31, "product-images/aerobook-go-14.jpg", "A dependable everyday laptop with a comfortable keyboard and slim carry-friendly profile.", 522, false, false],
  [2, "Summit Pro 15", "Summit", 94999, 11, 4.7, 12, "product-images/summit-pro-15.jpg", "A fast multi-tasking laptop with a roomy display and efficient cooling for long sessions.", 248, true, true],

  [3, "SonicArc Studio Headphones", "SonicArc", 11999, 20, 4.7, 30, "product-images/sonicarc-studio-headphones.jpg", "Detailed wireless audio, plush ear cushions, and adaptive noise reduction for focused listening.", 903, true, true],
  [3, "SoundCurrent Mini Speaker", "SoundCurrent", 4999, 15, 4.5, 46, "product-images/soundcurrent-mini-speaker.jpg", "Room-filling sound in a compact portable speaker with a durable splash-resistant shell.", 681, false, true],
  [3, "EchoLoop Sport Buds", "EchoLoop", 3999, 18, 4.4, 58, "product-images/echoloop-sport-buds.jpg", "Secure-fit earbuds with clear calls, sweat resistance, and a charging case made for commutes.", 514, true, false],
  [3, "SonicArc OpenFit", "SonicArc", 6999, 12, 4.6, 27, "product-images/sonicarc-openfit.jpg", "Open-ear comfort keeps you aware of your surroundings while balanced audio keeps you moving.", 377, false, true],
  [3, "StudioWave USB Microphone", "StudioWave", 8499, 17, 4.5, 22, "product-images/studiowave-usb-microphone.jpg", "A plug-and-play microphone with warm voice pickup for calls, streams, and home recordings.", 205, true, false],
  [3, "BeatBridge Wireless Headset", "BeatBridge", 5999, 14, 4.3, 39, "product-images/beatbridge-wireless-headset.jpg", "A comfortable over-ear fit, fold-flat frame, and easy controls for music on the move.", 439, false, true],

  [4, "PulseFit Active 4", "PulseFit", 12999, 16, 4.6, 31, "product-images/pulsefit-active-4.jpg", "Track workouts, recovery, and notifications with a bright always-ready display.", 711, true, true],
  [4, "Tempo Watch S", "Tempo", 8999, 12, 4.4, 43, "product-images/tempo-watch-s.jpg", "A lightweight smartwatch with helpful health trends and a comfortable day-to-night strap.", 489, false, true],
  [4, "PulseFit Luxe", "PulseFit", 16999, 10, 4.7, 18, "product-images/pulsefit-luxe.jpg", "Premium materials meet accurate fitness tracking and a crisp, easy-to-read screen.", 358, true, false],
  [4, "Orbit Kids Watch", "Orbit", 5999, 15, 4.3, 26, "product-images/orbit-kids-watch.jpg", "A simple, durable watch with activity goals and family-friendly daily reminders.", 263, false, false],
  [4, "Northstar Run GPS", "Northstar", 14999, 11, 4.6, 14, "product-images/northstar-run-gps.jpg", "Route tracking, pacing insights, and long battery life for focused training.", 304, true, true],

  [5, "Linen Coast Overshirt", "Thread & Co.", 3299, 20, 4.5, 40, "product-images/linen-coast-overshirt.jpg", "An easy layering piece in breathable linen-blend fabric with a relaxed modern cut.", 369, true, true],
  [5, "Everyday Classic Sneakers", "NovaStride", 4299, 18, 4.6, 33, "product-images/everyday-classic-sneakers.jpg", "Cushioned everyday sneakers with a clean silhouette and versatile neutral finish.", 588, false, true],
  [5, "Studio Knit Polo", "UrbanFlex", 2199, 15, 4.3, 61, "product-images/studio-knit-polo.jpg", "Soft textured cotton knit and a neat collar bring a smart-casual feel to your daily rotation.", 244, false, false],
  [5, "Weekend Carryall Tote", "UrbanCraft", 1899, 10, 4.4, 52, "product-images/weekend-carryall-tote.jpg", "A roomy, sturdy tote with an inner pocket for errands, travel, and everyday carry.", 417, true, false],

  [6, "CloudRest Duvet Set", "CozyNest", 5499, 18, 4.7, 21, "product-images/cloudrest-duvet-set.jpg", "A soft, breathable bedding set in a calm neutral palette for a more restful bedroom.", 503, true, true],
  [6, "Arc Table Lamp", "Nordic Living", 2799, 12, 4.5, 38, "product-images/arc-table-lamp.jpg", "Warm dimmable light and a minimal profile make this lamp an easy bedside companion.", 322, false, true],
  [6, "Morrow Ceramic Vase Set", "Clay & Co.", 2199, 15, 4.4, 29, "product-images/morrow-ceramic-vase-set.jpg", "Two hand-finished ceramic vases add a subtle, sculptural detail to shelves and tables.", 191, true, false],
  [6, "SoftForm Lounge Throw", "CozyNest", 1699, 20, 4.6, 56, "product-images/softform-lounge-throw.jpg", "A cozy woven throw with a soft hand feel for slow evenings and cool mornings.", 458, false, false],

  [7, "Field Notes Leather Journal", "Paperfolk", 1299, 10, 4.6, 71, "product-images/field-notes-leather-journal.jpg", "A refillable notebook with smooth paper, a durable cover, and a pen loop for daily notes.", 627, true, true],
  [7, "Daylight Polarized Sunglasses", "Sunward", 2499, 15, 4.4, 36, "product-images/daylight-polarized-sunglasses.jpg", "Lightweight frames with polarized lenses for comfortable everyday sun protection.", 309, false, true],
  [7, "Nomad Travel Organizer", "UrbanCraft", 1799, 12, 4.5, 47, "product-images/nomad-travel-organizer.jpg", "Keep chargers, documents, and small essentials neatly together on every trip.", 281, false, false],
  [7, "SonicArc Carry Case", "SonicArc", 999, 10, 4.3, 82, "product-images/sonicarc-carry-case.jpg", "A compact protective case with a soft lining for earbuds and other small essentials.", 146, true, false],
  [7, "FrameWorks Desk Stand", "FrameWorks", 1499, 18, 4.5, 44, "product-images/frameworks-desk-stand.jpg", "A sturdy adjustable stand keeps your phone or tablet at a comfortable viewing angle.", 238, false, true],
  [7, "Summit Insulated Bottle", "Summit", 1199, 15, 4.6, 63, "product-images/summit-insulated-bottle.jpg", "Double-wall insulation and a leak-resistant lid make this bottle ready for busy days.", 512, true, false],

  [8, "PixelForge Wireless Controller", "PixelForge", 5499, 15, 4.7, 25, "product-images/pixelforge-wireless-controller.jpg", "Responsive wireless controls, textured grips, and broad compatibility for long play sessions.", 492, true, true],
  [8, "ArcadeOne Mechanical Keyboard", "ArcadeOne", 6999, 12, 4.6, 20, "product-images/arcadeone-mechanical-keyboard.jpg", "Tactile switches, customizable lighting, and a compact layout built for precision.", 365, true, false],
  [8, "PixelForge Gaming Mouse", "PixelForge", 3499, 18, 4.5, 38, "product-images/pixelforge-gaming-mouse.jpg", "A balanced, lightweight mouse with responsive tracking and programmable side buttons.", 531, false, true],
  [8, "Northstar Gaming Headset", "Northstar", 7999, 14, 4.5, 17, "product-images/northstar-gaming-headset.jpg", "Clear team chat and immersive audio in a cushioned headset with a flip-to-mute mic.", 289, true, false],
  [8, "ArcadeOne Stream Deck Mini", "ArcadeOne", 8999, 10, 4.4, 12, "product-images/arcadeone-stream-deck-mini.jpg", "One-touch shortcuts make streaming, recording, and launching favorite apps effortless.", 154, false, true],
  [8, "PixelForge Desk Mat XL", "PixelForge", 1999, 20, 4.6, 57, "product-images/pixelforge-desk-mat-xl.jpg", "A smooth extended surface with a stitched edge for a tidy, comfortable gaming setup.", 318, false, false]
];

CartNovaData.legacyCategories = [
  { id: 101, name: "Books", description: "Learn & unwind", icon: "📚" },
  { id: 102, name: "Beauty", description: "Self-care picks", icon: "✨" },
  { id: 103, name: "Sports", description: "Move & play", icon: "🏃" }
];
CartNovaData.legacyProducts = originalCatalog
  .filter((product) => !retainedProductIds.has(product.id))
  .map((product) => ({
    ...product,
    categoryId: product.categoryId === 4 ? 101 : product.categoryId === 5 ? 102 : 103,
    brand: "CartNova Essentials",
    originalPrice: product.price,
    reviewCount: Math.floor(product.rating * 17),
    availability: product.stock > 0 ? "In stock" : "Out of stock",
    tags: ["legacy", "everyday"]
  }));
CartNovaData.products = originalCatalog
  .filter((product) => retainedProductIds.has(product.id))
  .map((product) => ({
    ...product,
    categoryId: retainedCategoryIds[product.id],
    image: product.image,
    brand: retainedBrands[product.id],
    originalPrice: product.price,
    reviewCount: Math.floor(product.rating * 17),
    availability: product.stock > 0 ? "In stock" : "Out of stock",
    tags: categoryTags[retainedCategoryIds[product.id]]
  }));
additionalCatalogRows.forEach((row, index) => {
  const [categoryId, name, brand, price, discount, rating, stock, photoId, description, reviewCount, featured, trending] = row;
  const product = {
    id: 23 + index,
    categoryId,
    name,
    brand,
    price,
    originalPrice: price,
    discount,
    rating,
    reviewCount,
    stock,
    availability: stock > 0 ? "In stock" : "Out of stock",
    tags: [...categoryTags[categoryId], name.split(" ")[0].toLowerCase()],
    image: imageUrl(photoId),
    description,
    featured,
    trending,
    popularity: reviewCount * rating,
    createdAt: `2026-11-${String(28 - (index % 28)).padStart(2, "0")}`
  };
  CartNovaData.products.push(product);
});

const expandedBrands = {
  1: ["NovaCore", "Aether", "Orbit", "Mira", "Terra"],
  2: ["Aero", "ByteCraft", "Northstar", "PixelForge", "Summit"],
  3: ["SonicArc", "EchoLoop", "BeatBridge", "StudioWave", "SoundCurrent"],
  4: ["PulseFit", "Tempo", "Northstar", "Orbit", "NovaWatch"],
  5: ["UrbanFlex", "Thread & Co.", "NovaStride", "UrbanCraft", "Coast"],
  6: ["CozyNest", "Nordic Living", "Clay & Co.", "Hearth", "CloudSoft"],
  7: ["UrbanCraft", "FrameWorks", "Summit", "Sunward", "Paperfolk"],
  8: ["PixelForge", "ArcadeOne", "Northstar", "NovaPlay", "ByteStation"]
};
const expandedNames = {
  1: ["Edge 5G Phone", "Pro Camera Phone", "Compact Smartphone", "Power Max Phone", "Lite 5G Phone"],
  2: ["Creator Laptop", "UltraSlim Laptop", "Business Notebook", "Gaming Laptop", "Student Laptop"],
  3: ["Wireless Earbuds", "Studio Headphones", "Portable Speaker", "Sport Headset", "Bluetooth Speaker"],
  4: ["Fitness Smartwatch", "Health Watch", "GPS Sports Watch", "Active Smartwatch", "Everyday Watch"],
  5: ["Classic Jacket", "Casual Shirt", "Comfort Sneakers", "Everyday Bag", "Summer Collection"],
  6: ["Cushion Set", "Table Lamp", "Decor Vase", "Soft Throw", "Storage Basket"],
  7: ["Travel Organizer", "Desk Stand", "Insulated Bottle", "Polarized Sunglasses", "Leather Journal"],
  8: ["Gaming Controller", "Mechanical Keyboard", "Gaming Mouse", "Gaming Headset", "Desk Mat"]
};
const expandedImages = {
  1: ["photo-1511707171634-5f897ff02aa9", "photo-1592750475338-74b7b21085ab", "photo-1605236453806-6ff36851218e"],
  2: ["photo-1496181133206-80ce9b88a853", "photo-1498050108023-c5249f4df085", "photo-1588872657578-7efd1f1555ed"],
  3: ["photo-1505740420928-5e560c06d30e", "photo-1590658268037-6bf12165a8df", "photo-1484704849700-f032a568e944"],
  4: ["photo-1523275335684-37898b6baf30", "photo-1524805444758-089113d48a6d", "photo-1434493789847-2f02dc6ca35d"],
  5: ["photo-1515886657613-9f3515b0c78f", "photo-1551028719-00167b16eac5", "photo-1542291026-7eec264c27ff"],
  6: ["photo-1493663284031-b7e3aefcae8e", "photo-1507473885765-e6ed057f782c", "photo-1584100936595-c0654b55a2e2"],
  7: ["photo-1553062407-98eeb64c6a62", "photo-1526170375885-4d8ecf77b99f", "photo-1517841905240-472988babdf9"],
  8: ["photo-1593305841991-05c297ba4575", "photo-1593508512255-86ab42a8e620", "photo-1612287230202-1ff1d85d1bdf"]
};

let nextExpandedProductId = Math.max(...CartNovaData.products.map((product) => product.id)) + 1;
const addExpandedProduct = (categoryId, sequence, variant) => {
  const brand = expandedBrands[categoryId][variant % expandedBrands[categoryId].length];
  const nameOption = expandedNames[categoryId][variant % expandedNames[categoryId].length];
  const photoId = expandedImages[categoryId][variant % expandedImages[categoryId].length];
  const price = 799 + ((sequence * 1379) % 62000);
  const discount = 5 + ((sequence * 3) % 26);
  const rating = 3.8 + ((sequence % 13) * 0.1);
  const stock = 8 + ((sequence * 7) % 120);
  const reviewCount = 12 + ((sequence * 19) % 480);

  CartNovaData.products.push({
    id: nextExpandedProductId++,
    categoryId,
    name: `${brand} ${nameOption} ${100 + variant}`,
    brand,
    price,
    originalPrice: price,
    discount,
    rating: Number(rating.toFixed(1)),
    reviewCount,
    stock,
    availability: "In stock",
    tags: [...categoryTags[categoryId], brand.toLowerCase().replace(/\s+/g, "-")],
    image: imageUrl(photoId),
    description: `A dependable ${nameOption.toLowerCase()} from ${brand}, selected for everyday use, strong value, and a clean CartNova experience.`,
    featured: sequence % 9 === 0,
    trending: sequence % 5 === 0,
    popularity: reviewCount * rating,
    createdAt: `2026-${String(1 + (sequence % 11)).padStart(2, "0")}-${String(1 + (sequence % 28)).padStart(2, "0")}`
  });
};

while (CartNovaData.products.length < 240) {
  const sequence = CartNovaData.products.length;
  const categoryId = (sequence % 8) + 1;
  const variant = Math.floor(sequence / 8);
  addExpandedProduct(categoryId, sequence, variant);
}

CartNovaData.categories.forEach((category) => {
  for (let index = 0; index < 150; index += 1) {
    const sequence = CartNovaData.products.length;
    addExpandedProduct(category.id, sequence, 1000 + index);
  }
});

function getCategoryById(id) {
  return CartNovaData.categories.find((c) => c.id === Number(id)) ||
    CartNovaData.legacyCategories.find((c) => c.id === Number(id));
}

function getProductById(id) {
  return CartNovaData.products.find((p) => p.id === Number(id)) ||
    CartNovaData.legacyProducts.find((p) => p.id === Number(id));
}

function getFinalPrice(product) {
  return Math.round(product.price * (1 - (product.discount || 0) / 100));
}

function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}
