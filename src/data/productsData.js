export const categoriesData = [
  {
    id: 'fruits',
    name: 'Organic Fruits',
    description: 'Hand-picked seasonal fruits bursting with natural sweetness and essential vitamins.',
    icon: 'Apple', // For rendering appropriate icon component
    bgColor: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400',
    hoverColor: 'hover:border-emerald-300 dark:hover:border-emerald-800',
    image: 'https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'vegetables',
    name: 'Fresh Vegetables',
    description: 'Crisp, colorful, and farm-fresh vegetables to bring health and flavor to every meal.',
    icon: 'Sprout',
    bgColor: 'bg-orange-50 text-orange-600 dark:bg-orange-950/40 dark:text-orange-400',
    hoverColor: 'hover:border-orange-300 dark:hover:border-orange-800',
    image: 'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'juices',
    name: 'Cold-Pressed Juices',
    description: 'Pure, raw elixirs extracted with care to preserve every drop of nutritional value.',
    icon: 'CupSoda',
    bgColor: 'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400',
    hoverColor: 'hover:border-amber-300 dark:hover:border-amber-800',
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&q=80&w=800'
  }
];

export const productsData = [
  {
    id: 'p1',
    name: 'Organic Tomatoes',
    category: 'vegetables',
    description: 'Farm fresh local variety, juicy and perfect for cooking or salads.',
    price: 40.00,
    unit: '1kg',
    rating: 5,
    badge: 'In Stock',
    badgeType: 'instock', // red-orange
    image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p2',
    name: 'Tropical Fusion Juice',
    category: 'juices',
    description: 'Cold-pressed, no sugar, rich blend of strawberries, orange, and apple.',
    price: 85.00,
    unit: '300ml',
    rating: 5,
    badge: 'Best Seller',
    badgeType: 'bestseller', // orange
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p3',
    name: 'Green Bell Peppers',
    category: 'vegetables',
    description: 'Crisp and fresh harvest, rich in vitamins and excellent crunch.',
    price: 60.00,
    unit: '500g',
    rating: 4,
    badge: 'Organic',
    badgeType: 'organic', // yellow-green
    image: 'https://images.unsplash.com/photo-1563565312874-8b3d68010f3c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p4',
    name: 'Assorted Apples',
    category: 'fruits',
    description: 'Premium quality mix of sweet Red Delicious and crisp Granny Smith apples.',
    price: 120.00,
    unit: '1kg',
    rating: 5,
    badge: null,
    badgeType: null,
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p5',
    name: 'Organic Bananas',
    category: 'fruits',
    description: 'Naturally ripened, sweet and creamy organic bananas packed with potassium.',
    price: 40.00,
    unit: '12 pcs',
    rating: 4,
    badge: 'Best Seller',
    badgeType: 'bestseller',
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p6',
    name: 'Cold-Pressed Orange Juice',
    category: 'juices',
    description: '100% natural, freshly squeezed orange juice with no artificial flavors or preservatives.',
    price: 75.00,
    unit: '300ml',
    rating: 5,
    badge: 'New',
    badgeType: 'new',
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p7',
    name: 'Sweet Sugar Baby Watermelon',
    category: 'fruits',
    description: 'Extremely sweet, dark green skin watermelon with rich red juicy flesh.',
    price: 90.00,
    unit: '1pc',
    rating: 5,
    badge: 'In Stock',
    badgeType: 'instock',
    image: 'https://images.unsplash.com/photo-1589984662646-e7b2e4962f18?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p8',
    name: 'Seedless Black Grapes',
    category: 'fruits',
    description: 'Juicy, sweet, and crisp black grapes, ideal for healthy snacking.',
    price: 80.00,
    unit: '500g',
    rating: 4,
    badge: null,
    badgeType: null,
    image: 'https://images.unsplash.com/photo-1537084642907-629340c7e09e?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p9',
    name: 'Fresh Red Onions',
    category: 'vegetables',
    description: 'Directly sourced local red onions, sharp flavor and long-lasting freshness.',
    price: 35.00,
    unit: '1kg',
    rating: 5,
    badge: 'Popular',
    badgeType: 'bestseller',
    image: 'https://images.unsplash.com/photo-1508747703725-719ae25db29f?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p10',
    name: 'Sweet Orange Carrots',
    category: 'vegetables',
    description: 'Farm-fresh, sweet and crunchy orange carrots, great for juices, salads, or cooking.',
    price: 50.00,
    unit: '500g',
    rating: 4,
    badge: 'Organic',
    badgeType: 'organic',
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p11',
    name: 'Alphonso Mangoes',
    category: 'fruits',
    description: 'King of Mangoes, famous for sweet aroma, rich pulpy texture and delicious taste.',
    price: 180.00,
    unit: '1kg',
    rating: 5,
    badge: 'Best Seller',
    badgeType: 'bestseller',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p12',
    name: 'Fresh Pomegranate (Anar)',
    category: 'fruits',
    description: 'Ruby-red sweet seeds filled with antioxidant richness, fresh and juicy.',
    price: 140.00,
    unit: '1kg',
    rating: 5,
    badge: 'Organic',
    badgeType: 'organic',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p13',
    name: 'Organic Honey Papaya',
    category: 'fruits',
    description: 'Sweet and vibrant orange flesh, packed with digestive enzymes and vitamins.',
    price: 55.00,
    unit: '1pc',
    rating: 4,
    badge: 'In Stock',
    badgeType: 'instock',
    image: 'https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p14',
    name: 'Sweet Pineapple',
    category: 'fruits',
    description: 'Tangy-sweet tropical fruit with golden flesh, rich in Vitamin C.',
    price: 75.00,
    unit: '1pc',
    rating: 4,
    badge: null,
    badgeType: null,
    image: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p15',
    name: 'Fresh Pink Guava',
    category: 'fruits',
    description: 'Local farm-fresh guavas with beautiful pink interior, sweet and fragrant.',
    price: 65.00,
    unit: '1kg',
    rating: 5,
    badge: 'New',
    badgeType: 'new',
    image: 'https://images.unsplash.com/photo-1614707267537-b85acf00c4b8?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p16',
    name: 'Seedless Green Grapes',
    category: 'fruits',
    description: 'Crisp, sweet, and seedless green grapes, perfect for healthy snacking.',
    price: 75.00,
    unit: '500g',
    rating: 4,
    badge: null,
    badgeType: null,
    image: 'https://images.unsplash.com/photo-1601275868399-45bec4f4cd9d?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p17',
    name: 'Nagpur Sweet Oranges',
    category: 'fruits',
    description: 'Famous sweet and juicy Nagpur oranges, highly refreshing and vitamin-dense.',
    price: 95.00,
    unit: '1kg',
    rating: 5,
    badge: 'Popular',
    badgeType: 'bestseller',
    image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p18',
    name: 'Yelakki Bananas',
    category: 'fruits',
    description: 'Small, highly sweet, and fragrant local banana variety of South India.',
    price: 60.00,
    unit: '500g',
    rating: 5,
    badge: 'Organic',
    badgeType: 'organic',
    image: 'https://images.unsplash.com/photo-1543218024-57a70143c369?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p19',
    name: 'Mahabaleshwar Strawberries',
    category: 'fruits',
    description: 'Plump, juicy, and bright red sweet strawberries freshly sourced.',
    price: 90.00,
    unit: '200g',
    rating: 5,
    badge: 'New',
    badgeType: 'new',
    image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p20',
    name: 'Fresh Custard Apple (Seethaphal)',
    category: 'fruits',
    description: 'Sweet, creamy custard-like pulp inside, a local favorite seasonal treat.',
    price: 110.00,
    unit: '1kg',
    rating: 4,
    badge: 'In Stock',
    badgeType: 'instock',
    image: 'https://images.unsplash.com/photo-1595181734394-b152d2f7fe00?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p21',
    name: 'Sweet Chikoo (Sapodilla)',
    category: 'fruits',
    description: 'Sweet and malty chikoo fruits, excellent for milkshakes or direct eating.',
    price: 60.00,
    unit: '1kg',
    rating: 4,
    badge: null,
    badgeType: null,
    image: 'https://images.unsplash.com/photo-1528826722302-d608453e588b?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p22',
    name: 'Exotic Zespri Kiwi',
    category: 'fruits',
    description: 'Imported premium kiwis with tangy-sweet green flesh, rich in fiber.',
    price: 120.00,
    unit: '3pcs',
    rating: 5,
    badge: 'Premium',
    badgeType: 'organic',
    image: 'https://images.unsplash.com/photo-1585052201332-b8c0ce30972f?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p23',
    name: 'Exotic Dragon Fruit',
    category: 'fruits',
    description: 'Striking pink skin with white speckled flesh, mild sweetness and high nutrients.',
    price: 85.00,
    unit: '1pc',
    rating: 4,
    badge: 'New',
    badgeType: 'new',
    image: 'https://images.unsplash.com/photo-1527325653568-7886a078e220?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p24',
    name: 'Sweet Muskmelon (Kharbuj)',
    category: 'fruits',
    description: 'Juicy and sweet orange pulp melon, perfect summer thirst quencher.',
    price: 50.00,
    unit: '1pc',
    rating: 4,
    badge: 'Popular',
    badgeType: 'bestseller',
    image: 'https://images.unsplash.com/photo-1571244856005-ab93d6b9a8bc?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p25',
    name: 'Fresh Red Plums',
    category: 'fruits',
    description: 'Sweet and sour juicy red plums, great source of vitamins and minerals.',
    price: 130.00,
    unit: '500g',
    rating: 4,
    badge: null,
    badgeType: null,
    image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p26',
    name: 'Fresh Jyoti Potatoes',
    category: 'vegetables',
    description: 'Premium quality fresh potatoes, essential everyday cooking ingredient.',
    price: 32.00,
    unit: '1kg',
    rating: 5,
    badge: 'In Stock',
    badgeType: 'instock',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p27',
    name: 'Fresh Cauliflower',
    category: 'vegetables',
    description: 'Clean, tightly packed white florets from local farms, fresh and crispy.',
    price: 38.00,
    unit: '1pc',
    rating: 4,
    badge: null,
    badgeType: null,
    image: 'https://images.unsplash.com/photo-1568584711291-75be79402b9b?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p28',
    name: 'Crisp Green Cabbage',
    category: 'vegetables',
    description: 'Freshly harvested cabbage, tight and crisp leaves, perfect for salads and stir fry.',
    price: 28.00,
    unit: '1pc',
    rating: 4,
    badge: null,
    badgeType: null,
    image: 'https://images.unsplash.com/photo-1581074817532-447a0487cdab?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p29',
    name: 'Fresh Palak (Spinach)',
    category: 'vegetables',
    description: 'Iron-rich fresh green spinach leaves, clean and nutrient-packed.',
    price: 20.00,
    unit: '1 bunch',
    rating: 5,
    badge: 'Organic',
    badgeType: 'organic',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p30',
    name: 'Fresh Coriander Leaves',
    category: 'vegetables',
    description: 'Fresh and aromatic coriander leaves, perfect for garnishing your daily dishes.',
    price: 15.00,
    unit: '1 bunch',
    rating: 5,
    badge: 'In Stock',
    badgeType: 'instock',
    image: 'https://images.unsplash.com/photo-1588879460618-924f0c458763?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p31',
    name: 'Aromatic Mint Leaves',
    category: 'vegetables',
    description: 'Fresh mint leaves, cooling aroma, perfect for chutneys, tea, and mocktails.',
    price: 15.00,
    unit: '1 bunch',
    rating: 4,
    badge: null,
    badgeType: null,
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p32',
    name: 'Tender Ladies Finger (Okra)',
    category: 'vegetables',
    description: 'Fresh, green, and tender okra (bhindi), sourced daily from nearby farms.',
    price: 42.00,
    unit: '500g',
    rating: 5,
    badge: 'Best Seller',
    badgeType: 'bestseller',
    image: 'https://images.unsplash.com/photo-1425543103975-343fa020eeef?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p33',
    name: 'Purple Round Brinjal',
    category: 'vegetables',
    description: 'Glossy, dark purple round brinjals, perfect for bharta or stuffing.',
    price: 35.00,
    unit: '500g',
    rating: 4,
    badge: null,
    badgeType: null,
    image: 'https://images.unsplash.com/photo-1590370229825-423528b348b5?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p34',
    name: 'Crisp Salad Cucumber',
    category: 'vegetables',
    description: 'Hydrating and crisp green cucumbers, perfect for salads and snacking.',
    price: 35.00,
    unit: '1kg',
    rating: 4,
    badge: 'In Stock',
    badgeType: 'instock',
    image: 'https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p35',
    name: 'Peeled Garlic Cloves',
    category: 'vegetables',
    description: 'Fresh, strongly flavored whole garlic bulbs with large cloves.',
    price: 45.00,
    unit: '200g',
    rating: 5,
    badge: 'Best Seller',
    badgeType: 'bestseller',
    image: 'https://images.unsplash.com/photo-1560717789-0ac7c58ac90a?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p36',
    name: 'Fresh Spicy Ginger',
    category: 'vegetables',
    description: 'Aromatic and fiery fresh ginger root, key ingredient for cooking and tea.',
    price: 38.00,
    unit: '250g',
    rating: 5,
    badge: null,
    badgeType: null,
    image: 'https://images.unsplash.com/photo-1599244909636-e17f04745b3e?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p37',
    name: 'Spicy Green Chilies',
    category: 'vegetables',
    description: 'Sharp, fiery hot local green chilies to add heat to your food.',
    price: 20.00,
    unit: '200g',
    rating: 5,
    badge: 'Organic',
    badgeType: 'organic',
    image: 'https://images.unsplash.com/photo-1588252303782-cb80119cb665?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p38',
    name: 'Juicy Lemons',
    category: 'vegetables',
    description: 'Tangy and juicy yellow lemons, rich source of citric acid.',
    price: 25.00,
    unit: '250g',
    rating: 5,
    badge: 'In Stock',
    badgeType: 'instock',
    image: 'https://images.unsplash.com/photo-1590502593747-42a996133562?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p39',
    name: 'Fresh Bottle Gourd (Lauki)',
    category: 'vegetables',
    description: 'Tender and light green bottle gourd, perfect for healthy juices and curries.',
    price: 30.00,
    unit: '1pc',
    rating: 4,
    badge: null,
    badgeType: null,
    image: 'https://images.unsplash.com/photo-1627998782928-2d8819582d92?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p40',
    name: 'Fresh Bitter Gourd (Karela)',
    category: 'vegetables',
    description: 'Crispy and bitter green gourds, excellent for health and sugar regulation.',
    price: 35.00,
    unit: '500g',
    rating: 4,
    badge: 'Organic',
    badgeType: 'organic',
    image: 'https://images.unsplash.com/photo-1582515073490-39981397c445?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p41',
    name: 'Tender French Beans',
    category: 'vegetables',
    description: 'Crispy green French beans, high in fiber and perfect for frying or boiling.',
    price: 48.00,
    unit: '500g',
    rating: 4,
    badge: null,
    badgeType: null,
    image: 'https://images.unsplash.com/photo-1567375691088-e02049e5821b?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p42',
    name: 'Fresh Green Broccoli',
    category: 'vegetables',
    description: 'Premium nutrient-dense green broccoli heads, fresh and crisp.',
    price: 80.00,
    unit: '1pc',
    rating: 5,
    badge: 'New',
    badgeType: 'new',
    image: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p43',
    name: 'Fresh Button Mushrooms',
    category: 'vegetables',
    description: 'Clean white button mushrooms, packed in sterile trays for hygiene.',
    price: 49.00,
    unit: '1 pack',
    rating: 4,
    badge: 'Popular',
    badgeType: 'bestseller',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p44',
    name: 'Fresh Organic Beetroot',
    category: 'vegetables',
    description: 'Deep red beets, rich in iron and nitrates, great for juices and cooking.',
    price: 32.00,
    unit: '500g',
    rating: 4,
    badge: 'Organic',
    badgeType: 'organic',
    image: 'https://images.unsplash.com/photo-1445282768818-728a11b1d747?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p45',
    name: 'Fresh Drumsticks (Moringa)',
    category: 'vegetables',
    description: 'High quality drumsticks, essential for South Indian Sambar, rich in iron.',
    price: 28.00,
    unit: '250g',
    rating: 5,
    badge: 'In Stock',
    badgeType: 'instock',
    image: 'https://images.unsplash.com/photo-1609144490986-8e293059d5b8?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'p46',
    name: 'Sweet Yellow Pumpkin',
    category: 'vegetables',
    description: 'Fresh cut sweet yellow pumpkin piece, ideal for sambar, soups and sweet dishes.',
    price: 40.00,
    unit: '1kg',
    rating: 4,
    badge: null,
    badgeType: null,
    image: 'https://images.unsplash.com/photo-1507372112812-788874bb8576?auto=format&fit=crop&q=80&w=600'
  }
];

export const testimonialsData = [
  {
    id: 1,
    name: 'Ananya R.',
    text: 'The quality of the vegetables from Pooja is unmatched. I can taste the difference in my cooking every single day.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    color: 'bg-emerald-500'
  },
  {
    id: 2,
    name: 'Karthik S.',
    text: 'Ordering via WhatsApp is so convenient. They always deliver the freshest fruits right to my doorstep.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    color: 'bg-orange-400'
  },
  {
    id: 3,
    name: 'Priya M.',
    text: 'Amazing selection of cold-pressed juices! The orange juice is my absolute favorite, and it contains no added sugar.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
    color: 'bg-amber-400'
  }
];

export const galleryData = [
  {
    id: 1,
    title: 'Fresh Tomato Basket',
    category: 'vegetables',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 2,
    title: 'Assorted Citrus Fruits',
    category: 'fruits',
    image: 'https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 3,
    title: 'Cold-Pressed Green Juice',
    category: 'juices',
    image: 'https://images.unsplash.com/photo-1610970881699-44a5587caaec?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 4,
    title: 'Organic Farm Harvest',
    category: 'farming',
    image: 'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 5,
    title: 'Fresh Berries Selection',
    category: 'fruits',
    image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 6,
    title: 'Leafy Vegetables Display',
    category: 'vegetables',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=800'
  }
];

export const whyChooseUsData = [
  {
    id: 1,
    title: 'Farm Fresh',
    description: 'We source all our vegetables and fruits directly from local farms in Madurai every single morning, ensuring maximum nutrient retention and crisp freshness.',
    icon: 'LeafyGreen'
  },
  {
    id: 2,
    title: 'Fast Delivery',
    description: 'Get your orders delivered to your doorstep within 24 hours. Safe, clean, and contact-free packaging ensures your family stays healthy.',
    icon: 'Truck'
  },
  {
    id: 3,
    title: 'Best Quality',
    description: 'Every piece of fruit and vegetable is hand-inspected for quality, size, and ripeness. If you are not satisfied, we offer instant replacement.',
    icon: 'BadgeCheck'
  },
  {
    id: 4,
    title: 'Affordable Prices',
    description: 'By cutting out middlemen, we pass the savings directly to you, making premium organic produce affordable for every household.',
    icon: 'Coins'
  }
];
