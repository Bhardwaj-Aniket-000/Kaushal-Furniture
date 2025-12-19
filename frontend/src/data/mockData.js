export const mockCategories = [
  {
    id: 'cat-001',
    categoryId: 'cat-001',
    name: 'School Furniture',
    slug: 'school-furniture',
    description: 'High-quality desks, benches, chairs, and tables for schools',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=500',
    displayOrder: 1,
    status: 'active',
    productCount: 45,
    createdAt: new Date('2024-01-15')
  },
  {
    id: 'cat-002',
    categoryId: 'cat-002',
    name: 'Whiteboards',
    slug: 'whiteboards',
    description: 'Marker boards, green boards, and notice boards',
    image: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=500',
    displayOrder: 2,
    status: 'active',
    productCount: 28,
    createdAt: new Date('2024-01-15')
  },
  {
    id: 'cat-003',
    categoryId: 'cat-003',
    name: 'Dusters & Accessories',
    slug: 'dusters-accessories',
    description: 'Board dusters, markers, and cleaning supplies',
    image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=500',
    displayOrder: 3,
    status: 'active',
    productCount: 15,
    createdAt: new Date('2024-01-15')
  },
  {
    id: 'cat-004',
    categoryId: 'cat-004',
    name: 'Laboratory Furniture',
    slug: 'laboratory-furniture',
    description: 'Lab tables, lab stools, and storage cabinets',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=500',
    displayOrder: 4,
    status: 'active',
    productCount: 22,
    createdAt: new Date('2024-01-15')
  },
  {
    id: 'cat-005',
    categoryId: 'cat-005',
    name: 'Library Furniture',
    slug: 'library-furniture',
    description: 'Bookshelves, reading tables, and computer tables',
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=500',
    displayOrder: 5,
    status: 'active',
    productCount: 18,
    createdAt: new Date('2024-01-15')
  }
];

export const mockProducts = [
  {
    id: 'prod-001',
    productCode: 'BS-FUR-001',
    name: 'Ergonomic Student Desk',
    category: 'School Furniture',
    categoryId: 'cat-001',
    shortDescription: 'Comfortable and durable student desk with spacious storage',
    description: 'Our Ergonomic Student Desk is designed with student comfort and productivity in mind. Made from premium quality materials, it features a spacious desktop, built-in book storage, and adjustable height options. The desk is scratch-resistant and easy to clean, making it perfect for daily classroom use.',
    specifications: {
      material: 'Premium Plywood & Steel Frame',
      dimensions: '60cm x 45cm x 75cm',
      weight: '12 kg',
      colors: ['Brown', 'Grey', 'Blue', 'Green'],
      warranty: '2 Years'
    },
    features: [
      'Scratch-resistant laminated surface',
      'Ergonomic design for proper posture',
      'Built-in book storage compartment',
      'Easy to clean and maintain',
      'Sturdy steel frame construction',
      'Available in multiple colors'
    ],
    price: 'Request Quote',
    images: [
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800',
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800'
    ],
    stockStatus: 'In Stock',
    status: 'active',
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-01')
  },
  {
    id: 'prod-002',
    productCode: 'BS-FUR-002',
    name: 'Dual Student Desk Bench',
    category: 'School Furniture',
    categoryId: 'cat-001',
    shortDescription: 'Space-saving dual desk bench for two students',
    description: 'Perfect for maximizing classroom space, our Dual Student Desk Bench accommodates two students comfortably. Features individual storage spaces and a shared central divider for books and supplies.',
    specifications: {
      material: 'Engineered Wood & Metal',
      dimensions: '120cm x 50cm x 75cm',
      weight: '22 kg',
      colors: ['Natural Wood', 'Dark Brown', 'Light Grey'],
      warranty: '2 Years'
    },
    features: [
      'Accommodates two students',
      'Individual storage compartments',
      'Space-efficient design',
      'Durable construction',
      'Easy assembly'
    ],
    price: 'Request Quote',
    images: [
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800',
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800'
    ],
    stockStatus: 'In Stock',
    status: 'active',
    createdAt: new Date('2024-02-05'),
    updatedAt: new Date('2024-02-05')
  },
  {
    id: 'prod-003',
    productCode: 'BS-FUR-003',
    name: 'Stackable Classroom Chair',
    category: 'School Furniture',
    categoryId: 'cat-001',
    shortDescription: 'Lightweight and stackable chair for easy storage',
    description: 'Our Stackable Classroom Chair is designed for flexibility and convenience. Lightweight yet sturdy, these chairs can be easily stacked for storage, making them ideal for multipurpose rooms and classrooms.',
    specifications: {
      material: 'High-Grade Plastic & Steel',
      dimensions: '45cm x 45cm x 80cm',
      weight: '4.5 kg',
      colors: ['Red', 'Blue', 'Green', 'Yellow', 'Orange'],
      warranty: '1 Year'
    },
    features: [
      'Stackable design saves space',
      'Lightweight and portable',
      'Ergonomic backrest',
      'Non-slip rubber feet',
      'Available in vibrant colors'
    ],
    price: 'Request Quote',
    images: [
      'https://images.unsplash.com/photo-1503602642458-232111445657?w=800',
      'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800'
    ],
    stockStatus: 'In Stock',
    status: 'active',
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-10')
  },
  {
    id: 'prod-004',
    productCode: 'BS-WB-001',
    name: 'Magnetic Whiteboard 4x6 ft',
    category: 'Whiteboards',
    categoryId: 'cat-002',
    shortDescription: 'Premium magnetic whiteboard with aluminum frame',
    description: 'High-quality magnetic whiteboard with a smooth writing surface that resists ghosting and staining. The aluminum frame provides durability and a professional look. Includes marker tray and mounting hardware.',
    specifications: {
      material: 'Porcelain Steel Surface',
      dimensions: '4ft x 6ft (122cm x 183cm)',
      weight: '18 kg',
      colors: ['White'],
      warranty: '5 Years'
    },
    features: [
      'Magnetic surface',
      'Ghost-free writing',
      'Scratch-resistant',
      'Aluminum frame',
      'Includes marker tray',
      'Easy wall mounting'
    ],
    price: 'Request Quote',
    images: [
      'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=800',
      'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800'
    ],
    stockStatus: 'In Stock',
    status: 'active',
    createdAt: new Date('2024-02-12'),
    updatedAt: new Date('2024-02-12')
  },
  {
    id: 'prod-005',
    productCode: 'BS-WB-002',
    name: 'Green Chalkboard 3x4 ft',
    category: 'Whiteboards',
    categoryId: 'cat-002',
    shortDescription: 'Traditional green chalkboard with wooden frame',
    description: 'Classic green chalkboard perfect for traditional teaching methods. Features a smooth writing surface that provides excellent chalk visibility and easy erasing. Wooden frame adds a classic touch.',
    specifications: {
      material: 'Ceramic Steel Surface',
      dimensions: '3ft x 4ft (91cm x 122cm)',
      weight: '12 kg',
      colors: ['Dark Green'],
      warranty: '3 Years'
    },
    features: [
      'Smooth writing surface',
      'Easy to erase',
      'Wooden frame',
      'Includes chalk tray',
      'Wall mountable',
      'Durable construction'
    ],
    price: 'Request Quote',
    images: [
      'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800',
      'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800'
    ],
    stockStatus: 'In Stock',
    status: 'active',
    createdAt: new Date('2024-02-15'),
    updatedAt: new Date('2024-02-15')
  },
  {
    id: 'prod-006',
    productCode: 'BS-ACC-001',
    name: 'Premium Board Duster Set',
    category: 'Dusters & Accessories',
    categoryId: 'cat-003',
    shortDescription: 'Set of 3 high-quality board dusters',
    description: 'Professional-grade board dusters that effectively clean whiteboards and chalkboards without leaving residue. Soft felt material ensures scratch-free cleaning. Set includes 3 dusters.',
    specifications: {
      material: 'Soft Felt & Wooden Handle',
      dimensions: '15cm x 6cm x 4cm',
      weight: '0.2 kg (per piece)',
      colors: ['Blue', 'Green', 'Red'],
      warranty: '6 Months'
    },
    features: [
      'Soft felt material',
      'Scratch-free cleaning',
      'Ergonomic wooden handle',
      'Set of 3 dusters',
      'Long-lasting',
      'Easy to clean'
    ],
    price: 'Request Quote',
    images: [
      'https://images.unsplash.com/photo-1588072432836-e10032774350?w=800',
      'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800'
    ],
    stockStatus: 'In Stock',
    status: 'active',
    createdAt: new Date('2024-02-18'),
    updatedAt: new Date('2024-02-18')
  },
  {
    id: 'prod-007',
    productCode: 'BS-ACC-002',
    name: 'Whiteboard Marker Set (12 pcs)',
    category: 'Dusters & Accessories',
    categoryId: 'cat-003',
    shortDescription: 'Non-toxic whiteboard markers in assorted colors',
    description: 'High-quality whiteboard markers with vibrant, long-lasting ink. Non-toxic and low-odor formula makes them safe for classroom use. Set includes 12 markers in assorted colors.',
    specifications: {
      material: 'Non-toxic Ink',
      dimensions: '14cm length',
      weight: '0.5 kg (set)',
      colors: ['Black', 'Blue', 'Red', 'Green', 'Orange', 'Purple', 'Brown', 'Pink', 'Yellow', 'Light Blue', 'Light Green', 'Magenta'],
      warranty: '3 Months'
    },
    features: [
      'Non-toxic formula',
      'Low odor',
      'Vibrant colors',
      'Easy to erase',
      'Bullet tip',
      'Set of 12 markers'
    ],
    price: 'Request Quote',
    images: [
      'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=800',
      'https://images.unsplash.com/photo-1588072432836-e10032774350?w=800'
    ],
    stockStatus: 'In Stock',
    status: 'active',
    createdAt: new Date('2024-02-20'),
    updatedAt: new Date('2024-02-20')
  },
  {
    id: 'prod-008',
    productCode: 'BS-LAB-001',
    name: 'Science Laboratory Table',
    category: 'Laboratory Furniture',
    categoryId: 'cat-004',
    shortDescription: 'Chemical-resistant lab table with storage',
    description: 'Professional laboratory table designed for science experiments. Features a chemical-resistant surface, built-in storage drawers, and sturdy construction. Perfect for chemistry, physics, and biology labs.',
    specifications: {
      material: 'Chemical-Resistant Laminate & Steel',
      dimensions: '180cm x 75cm x 90cm',
      weight: '65 kg',
      colors: ['Grey', 'Black'],
      warranty: '3 Years'
    },
    features: [
      'Chemical-resistant surface',
      'Built-in storage drawers',
      'Sturdy steel frame',
      'Easy to clean',
      'Heat-resistant',
      'Adjustable leveling feet'
    ],
    price: 'Request Quote',
    images: [
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800',
      'https://images.unsplash.com/photo-1581093458791-9d42e1d36a7e?w=800'
    ],
    stockStatus: 'Made to Order',
    status: 'active',
    createdAt: new Date('2024-02-22'),
    updatedAt: new Date('2024-02-22')
  },
  {
    id: 'prod-009',
    productCode: 'BS-LAB-002',
    name: 'Laboratory Stool with Backrest',
    category: 'Laboratory Furniture',
    categoryId: 'cat-004',
    shortDescription: 'Adjustable height lab stool with comfortable backrest',
    description: 'Ergonomic laboratory stool with adjustable height and comfortable backrest. Features a chemical-resistant seat and sturdy base with casters for easy mobility.',
    specifications: {
      material: 'Chemical-Resistant Plastic & Chrome Steel',
      dimensions: '45cm diameter seat, Height: 50-70cm (adjustable)',
      weight: '8 kg',
      colors: ['Black', 'Grey', 'Blue'],
      warranty: '2 Years'
    },
    features: [
      'Adjustable height',
      'Comfortable backrest',
      'Chemical-resistant seat',
      'Swivel base',
      'Smooth-rolling casters',
      'Sturdy construction'
    ],
    price: 'Request Quote',
    images: [
      'https://images.unsplash.com/photo-1503602642458-232111445657?w=800',
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800'
    ],
    stockStatus: 'In Stock',
    status: 'active',
    createdAt: new Date('2024-02-25'),
    updatedAt: new Date('2024-02-25')
  },
  {
    id: 'prod-010',
    productCode: 'BS-LIB-001',
    name: 'Library Bookshelf 6-Tier',
    category: 'Library Furniture',
    categoryId: 'cat-005',
    shortDescription: 'Spacious 6-tier bookshelf for library organization',
    description: 'Large capacity bookshelf perfect for school libraries. Features 6 adjustable shelves that can accommodate books of various sizes. Sturdy construction ensures long-lasting durability.',
    specifications: {
      material: 'Engineered Wood & Metal Frame',
      dimensions: '180cm x 90cm x 35cm',
      weight: '45 kg',
      colors: ['Natural Wood', 'Walnut', 'White'],
      warranty: '3 Years'
    },
    features: [
      '6 adjustable shelves',
      'Large capacity',
      'Sturdy metal frame',
      'Easy assembly',
      'Anti-tip safety feature',
      'Scratch-resistant finish'
    ],
    price: 'Request Quote',
    images: [
      'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800',
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800'
    ],
    stockStatus: 'In Stock',
    status: 'active',
    createdAt: new Date('2024-02-28'),
    updatedAt: new Date('2024-02-28')
  }
];

export const mockInquiries = [
  {
    id: 'inq-001',
    inquiryId: 'INQ-001234',
    customerName: 'Rajesh Kumar',
    institutionName: 'ABC Public School',
    phone: '9876543210',
    email: 'rajesh@abcschool.com',
    address: '123, School Road, Delhi - 110001',
    productId: 'prod-001',
    productName: 'Ergonomic Student Desk',
    quantity: 50,
    deliveryTimeline: '2 weeks',
    customization: 'School logo on desk',
    preferredContact: 'WhatsApp',
    status: 'New',
    priority: 'High',
    notes: [],
    inquiryDate: new Date('2024-12-01'),
    convertedToOrder: false,
    orderValue: 0
  },
  {
    id: 'inq-002',
    inquiryId: 'INQ-001235',
    customerName: 'Priya Sharma',
    institutionName: 'Modern High School',
    phone: '9876543211',
    email: 'priya@modernhigh.com',
    address: '456, Education Lane, Mumbai - 400001',
    productId: 'prod-004',
    productName: 'Magnetic Whiteboard 4x6 ft',
    quantity: 15,
    deliveryTimeline: '1 week',
    customization: '',
    preferredContact: 'Email',
    status: 'Contacted',
    priority: 'Medium',
    notes: [
      { note: 'Customer called for pricing', addedBy: 'Admin', addedAt: new Date('2024-12-02') }
    ],
    inquiryDate: new Date('2024-11-28'),
    convertedToOrder: false,
    orderValue: 0
  },
  {
    id: 'inq-003',
    inquiryId: 'INQ-001236',
    customerName: 'Amit Patel',
    institutionName: 'Green Valley School',
    phone: '9876543212',
    email: 'amit@greenvalley.edu',
    address: '789, Valley Road, Bangalore - 560001',
    productId: 'prod-008',
    productName: 'Science Laboratory Table',
    quantity: 20,
    deliveryTimeline: '3 weeks',
    customization: 'Custom size required',
    preferredContact: 'Phone',
    status: 'Quoted',
    priority: 'High',
    notes: [
      { note: 'Quote sent via email', addedBy: 'Admin', addedAt: new Date('2024-11-30') },
      { note: 'Customer requested custom dimensions', addedBy: 'Admin', addedAt: new Date('2024-12-01') }
    ],
    inquiryDate: new Date('2024-11-25'),
    convertedToOrder: false,
    orderValue: 0
  },
  {
    id: 'inq-004',
    inquiryId: 'INQ-001237',
    customerName: 'Sunita Reddy',
    institutionName: 'Sunrise Academy',
    phone: '9876543213',
    email: 'sunita@sunriseacademy.com',
    address: '321, Academy Street, Hyderabad - 500001',
    productId: 'prod-002',
    productName: 'Dual Student Desk Bench',
    quantity: 100,
    deliveryTimeline: '4 weeks',
    customization: '',
    preferredContact: 'WhatsApp',
    status: 'Converted',
    priority: 'High',
    notes: [
      { note: 'Order confirmed', addedBy: 'Admin', addedAt: new Date('2024-12-03') },
      { note: 'Payment received', addedBy: 'Admin', addedAt: new Date('2024-12-04') }
    ],
    inquiryDate: new Date('2024-11-20'),
    convertedToOrder: true,
    orderValue: 500000
  },
  {
    id: 'inq-005',
    inquiryId: 'INQ-001238',
    customerName: 'Vikram Singh',
    institutionName: 'Royal Public School',
    phone: '9876543214',
    email: 'vikram@royalpublic.com',
    address: '654, Royal Avenue, Jaipur - 302001',
    productId: 'prod-010',
    productName: 'Library Bookshelf 6-Tier',
    quantity: 30,
    deliveryTimeline: '2 weeks',
    customization: 'Different color options',
    preferredContact: 'Email',
    status: 'New',
    priority: 'Medium',
    notes: [],
    inquiryDate: new Date('2024-12-05'),
    convertedToOrder: false,
    orderValue: 0
  }
];

export const mockClients = [
  {
    id: 'client-001',
    clientName: 'Dr. Meena Sharma',
    designation: 'Principal',
    institutionName: 'Delhi Public School',
    institutionLogo: 'https://via.placeholder.com/100x100?text=DPS',
    rating: 5,
    testimonial: 'Bansal Industries has been our trusted partner for school furniture for over 5 years. Their products are of excellent quality and their service is outstanding. Highly recommended!',
    location: 'Delhi, India',
    projectDetails: 'Furnished 80 classrooms with desks and chairs',
    featured: true,
    status: 'active',
    date: new Date('2024-01-15')
  },
  {
    id: 'client-002',
    clientName: 'Prof. Rajesh Kumar',
    designation: 'Director',
    institutionName: 'Modern International School',
    institutionLogo: 'https://via.placeholder.com/100x100?text=MIS',
    rating: 5,
    testimonial: 'The laboratory furniture we purchased from Bansal Industries is top-notch. The chemical-resistant tables are perfect for our science labs. Great quality at competitive prices!',
    location: 'Mumbai, India',
    projectDetails: 'Complete laboratory furniture setup for 10 labs',
    featured: true,
    status: 'active',
    date: new Date('2024-02-10')
  },
  {
    id: 'client-003',
    clientName: 'Mrs. Anita Desai',
    designation: 'Administrator',
    institutionName: 'Greenwood High School',
    institutionLogo: 'https://via.placeholder.com/100x100?text=GHS',
    rating: 4,
    testimonial: 'We are very satisfied with the whiteboards and classroom furniture. The installation was quick and professional. Will definitely order again for our new campus.',
    location: 'Bangalore, India',
    projectDetails: 'Supplied whiteboards and furniture for 50 classrooms',
    featured: true,
    status: 'active',
    date: new Date('2024-03-05')
  },
  {
    id: 'client-004',
    clientName: 'Mr. Suresh Patel',
    designation: 'Principal',
    institutionName: 'Bright Future Academy',
    institutionLogo: 'https://via.placeholder.com/100x100?text=BFA',
    rating: 5,
    testimonial: 'Excellent products and customer service! The team at Bansal Industries understood our requirements perfectly and delivered exactly what we needed. The furniture is durable and looks great.',
    location: 'Ahmedabad, India',
    projectDetails: 'Complete school furniture for new campus',
    featured: false,
    status: 'active',
    date: new Date('2024-04-12')
  },
  {
    id: 'client-005',
    clientName: 'Dr. Kavita Reddy',
    designation: 'Dean',
    institutionName: 'St. Mary\'s Convent School',
    institutionLogo: 'https://via.placeholder.com/100x100?text=SMCS',
    rating: 5,
    testimonial: 'We have been purchasing from Bansal Industries for the past 3 years. Their library furniture is exceptional - sturdy, elegant, and functional. Highly professional team!',
    location: 'Hyderabad, India',
    projectDetails: 'Library furniture and reading room setup',
    featured: true,
    status: 'active',
    date: new Date('2024-05-20')
  },
  {
    id: 'client-006',
    clientName: 'Mr. Arun Verma',
    designation: 'Chairman',
    institutionName: 'Rainbow International School',
    institutionLogo: 'https://via.placeholder.com/100x100?text=RIS',
    rating: 4,
    testimonial: 'Good quality furniture at reasonable prices. The delivery was on time and the installation team was very professional. Happy with our purchase.',
    location: 'Pune, India',
    projectDetails: 'Classroom furniture for 40 rooms',
    featured: false,
    status: 'active',
    date: new Date('2024-06-15')
  },
  {
    id: 'client-007',
    clientName: 'Mrs. Lakshmi Iyer',
    designation: 'Principal',
    institutionName: 'Vidya Mandir School',
    institutionLogo: 'https://via.placeholder.com/100x100?text=VMS',
    rating: 5,
    testimonial: 'Outstanding quality and service! The customization options allowed us to get exactly what we wanted. The furniture has been in use for 2 years now and still looks brand new.',
    location: 'Chennai, India',
    projectDetails: 'Custom-designed furniture for 60 classrooms',
    featured: true,
    status: 'active',
    date: new Date('2024-07-08')
  },
  {
    id: 'client-008',
    clientName: 'Dr. Ramesh Gupta',
    designation: 'Director',
    institutionName: 'Excellence Public School',
    institutionLogo: 'https://via.placeholder.com/100x100?text=EPS',
    rating: 5,
    testimonial: 'Bansal Industries provided us with complete furniture solutions for our new school building. From desks to lab equipment, everything is of premium quality. Excellent after-sales support!',
    location: 'Lucknow, India',
    projectDetails: 'Complete furniture for new 5-floor school building',
    featured: true,
    status: 'active',
    date: new Date('2024-08-22')
  }
];

export const mockGallery = [
  {
    id: 'gal-001',
    url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800',
    publicId: 'gallery-001',
    category: 'Products',
    title: 'Student Desk Collection',
    description: 'Our range of ergonomic student desks',
    altText: 'Student desks display',
    status: 'public',
    displayOrder: 1,
    uploadedAt: new Date('2024-01-10')
  },
  {
    id: 'gal-002',
    url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800',
    publicId: 'gallery-002',
    category: 'Installations',
    title: 'Classroom Setup - DPS Delhi',
    description: 'Complete classroom furniture installation',
    altText: 'Classroom furniture installation',
    status: 'public',
    displayOrder: 2,
    uploadedAt: new Date('2024-01-15')
  },
  {
    id: 'gal-003',
    url: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=800',
    publicId: 'gallery-003',
    category: 'Products',
    title: 'Whiteboard Collection',
    description: 'Various sizes of magnetic whiteboards',
    altText: 'Whiteboard products',
    status: 'public',
    displayOrder: 3,
    uploadedAt: new Date('2024-01-20')
  },
  {
    id: 'gal-004',
    url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800',
    publicId: 'gallery-004',
    category: 'Installations',
    title: 'Science Lab Setup',
    description: 'Complete laboratory furniture installation',
    altText: 'Laboratory furniture setup',
    status: 'public',
    displayOrder: 4,
    uploadedAt: new Date('2024-02-01')
  },
  {
    id: 'gal-005',
    url: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800',
    publicId: 'gallery-005',
    category: 'Installations',
    title: 'Library Furniture Setup',
    description: 'Modern library with our bookshelves',
    altText: 'Library furniture installation',
    status: 'public',
    displayOrder: 5,
    uploadedAt: new Date('2024-02-10')
  },
  {
    id: 'gal-006',
    url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800',
    publicId: 'gallery-006',
    category: 'Factory',
    title: 'Manufacturing Unit',
    description: 'Our state-of-the-art production facility',
    altText: 'Factory manufacturing floor',
    status: 'public',
    displayOrder: 6,
    uploadedAt: new Date('2024-02-15')
  },
  {
    id: 'gal-007',
    url: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=800',
    publicId: 'gallery-007',
    category: 'Products',
    title: 'Classroom Chairs',
    description: 'Stackable and ergonomic classroom chairs',
    altText: 'Classroom chair products',
    status: 'public',
    displayOrder: 7,
    uploadedAt: new Date('2024-02-20')
  },
  {
    id: 'gal-008',
    url: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800',
    publicId: 'gallery-008',
    category: 'Factory',
    title: 'Quality Control Department',
    description: 'Rigorous quality checks on every product',
    altText: 'Quality control process',
    status: 'public',
    displayOrder: 8,
    uploadedAt: new Date('2024-02-25')
  },
  {
    id: 'gal-009',
    url: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800',
    publicId: 'gallery-009',
    category: 'Installations',
    title: 'Computer Lab Setup',
    description: 'Modern computer lab with our furniture',
    altText: 'Computer lab installation',
    status: 'public',
    displayOrder: 9,
    uploadedAt: new Date('2024-03-01')
  },
  {
    id: 'gal-010',
    url: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=800',
    publicId: 'gallery-010',
    category: 'Products',
    title: 'Board Accessories',
    description: 'Markers, dusters, and cleaning supplies',
    altText: 'Board accessories products',
    status: 'public',
    displayOrder: 10,
    uploadedAt: new Date('2024-03-05')
  },
  {
    id: 'gal-011',
    url: 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=800',
    publicId: 'gallery-011',
    category: 'Factory',
    title: 'Packaging Department',
    description: 'Careful packaging for safe delivery',
    altText: 'Packaging process',
    status: 'public',
    displayOrder: 11,
    uploadedAt: new Date('2024-03-10')
  },
  {
    id: 'gal-012',
    url: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800',
    publicId: 'gallery-012',
    category: 'Events',
    title: 'Education Expo 2024',
    description: 'Our stall at the national education expo',
    altText: 'Exhibition stall',
    status: 'public',
    displayOrder: 12,
    uploadedAt: new Date('2024-03-15')
  },
  {
    id: 'gal-013',
    url: 'https://images.unsplash.com/photo-1581093458791-9d42e1d36a7e?w=800',
    publicId: 'gallery-013',
    category: 'Factory',
    title: 'Assembly Line',
    description: 'Efficient assembly process',
    altText: 'Assembly line',
    status: 'public',
    displayOrder: 13,
    uploadedAt: new Date('2024-03-20')
  },
  {
    id: 'gal-014',
    url: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800',
    publicId: 'gallery-014',
    category: 'Products',
    title: 'Green Chalkboards',
    description: 'Traditional chalkboards for classrooms',
    altText: 'Chalkboard products',
    status: 'public',
    displayOrder: 14,
    uploadedAt: new Date('2024-03-25')
  },
  {
    id: 'gal-015',
    url: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800',
    publicId: 'gallery-015',
    category: 'Events',
    title: 'School Principals Meet',
    description: 'Product demonstration for school principals',
    altText: 'Event photo',
    status: 'public',
    displayOrder: 15,
    uploadedAt: new Date('2024-03-30')
  }
];

// Initialize localStorage with mock data if empty
export const initializeMockData = () => {
  if (!localStorage.getItem('bansalProducts')) {
    localStorage.setItem('bansalProducts', JSON.stringify(mockProducts));
  }
  if (!localStorage.getItem('bansalCategories')) {
    localStorage.setItem('bansalCategories', JSON.stringify(mockCategories));
  }
  if (!localStorage.getItem('bansalInquiries')) {
    localStorage.setItem('bansalInquiries', JSON.stringify(mockInquiries));
  }
  if (!localStorage.getItem('bansalClients')) {
    localStorage.setItem('bansalClients', JSON.stringify(mockClients));
  }
  if (!localStorage.getItem('bansalGallery')) {
    localStorage.setItem('bansalGallery', JSON.stringify(mockGallery));
  }
};
