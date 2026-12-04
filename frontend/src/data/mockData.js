export const MOCK_USER = {
  id: 1,
  full_name: 'Muwahid Cheema',
  email: 'muwahid@vendra.pk',
  phone: '+92 300 1234567',
  address: 'Hostel Block B, University of the Punjab, Lahore',
  avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
};

export const MOCK_CATEGORIES = [
  { id: 1, name: 'All', slug: 'all', icon: 'grid-outline' },
  { id: 2, name: 'Electronics', slug: 'electronics', icon: 'headset-outline' },
  { id: 3, name: 'Apparel', slug: 'apparel', icon: 'shirt-outline' },
  { id: 4, name: 'Footwear', slug: 'footwear', icon: 'footsteps-outline' },
  { id: 5, name: 'Accessories', slug: 'accessories', icon: 'watch-outline' },
];

export const MOCK_PRODUCTS = [
  {
    id: 101,
    name: 'Studio Wireless ANC Headphones',
    slug: 'studio-wireless-anc-headphones',
    description:
      'Active noise-canceling over-ear headphones with 40-hour battery life, multipoint Bluetooth 5.3, and memory foam ear cushions.',
    price: 12500,
    stock: 14,
    category_id: 2,
    category_name: 'Electronics',
    rating: 4.8,
    review_count: 32,
    is_featured: true,
    variants: ['Matte Black', 'Silver Mist'],
    image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
  },
  {
    id: 102,
    name: 'Minimalist Slate Hoodie',
    slug: 'minimalist-slate-hoodie',
    description:
      'Heavyweight 400 GSM brushed cotton fleece pullover hoodie with a relaxed drop-shoulder fit and ribbed cuffs.',
    price: 4200,
    stock: 25,
    category_id: 3,
    category_name: 'Apparel',
    rating: 4.6,
    review_count: 19,
    is_featured: true,
    variants: ['S', 'M', 'L', 'XL'],
    image_url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80',
  },
  {
    id: 103,
    name: 'Velocity Runner Sneakers',
    slug: 'velocity-runner-sneakers',
    description:
      'Breathable engineered mesh upper paired with responsive EVA midsole cushioning for everyday training and casual wear.',
    price: 8900,
    stock: 9,
    category_id: 4,
    category_name: 'Footwear',
    rating: 4.7,
    review_count: 41,
    is_featured: true,
    variants: ['40', '41', '42', '43'],
    image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
  },
  {
    id: 104,
    name: 'Chrono Classic Leather Watch',
    slug: 'chrono-classic-leather-watch',
    description:
      'Scratch-resistant sapphire crystal dial, Japanese quartz movement, and genuine full-grain brown leather strap.',
    price: 9500,
    stock: 6,
    category_id: 5,
    category_name: 'Accessories',
    rating: 4.9,
    review_count: 27,
    is_featured: false,
    variants: ['Brown Leather', 'Black Strap'],
    image_url: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=80',
  },
  {
    id: 105,
    name: 'Mechanical Keychron TKL Keyboard',
    slug: 'mechanical-keychron-tkl-keyboard',
    description:
      'Hot-swappable 87-key wireless mechanical keyboard with tactile brown switches, white backlight, and aluminum frame.',
    price: 15800,
    stock: 11,
    category_id: 2,
    category_name: 'Electronics',
    rating: 4.9,
    review_count: 54,
    is_featured: true,
    variants: ['Brown Switch', 'Red Switch'],
    image_url: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=600&q=80',
  },
  {
    id: 106,
    name: 'Everyday Urban Backpack (22L)',
    slug: 'everyday-urban-backpack',
    description:
      'Water-resistant ballistic nylon laptop backpack with padded 16-inch sleeve, hidden anti-theft pocket, and luggage strap.',
    price: 5600,
    stock: 18,
    category_id: 5,
    category_name: 'Accessories',
    rating: 4.5,
    review_count: 15,
    is_featured: false,
    variants: ['Charcoal', 'Teal Slate'],
    image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
  },
];

export const MOCK_REVIEWS = [
  {
    id: 1,
    product_id: 101,
    user_name: 'Affan Mobeen',
    rating: 5,
    comment: 'Noise cancellation blocks out hostel fan and traffic noise completely. Battery easily lasts a week.',
    is_verified: true,
    created_at: '2026-11-18',
  },
  {
    id: 2,
    product_id: 101,
    user_name: 'Umama Chaudhary',
    rating: 4,
    comment: 'Super comfortable ear pads even during long coding sessions. Mic quality is solid for calls.',
    is_verified: true,
    created_at: '2026-11-24',
  },
  {
    id: 3,
    product_id: 102,
    user_name: 'Zainab Tariq',
    rating: 5,
    comment: 'Fabric weight feels genuinely premium and holds its shape after washing.',
    is_verified: true,
    created_at: '2026-11-29',
  },
  {
    id: 4,
    product_id: 103,
    user_name: 'Bilal Ahmed',
    rating: 5,
    comment: 'True to size and very lightweight for daily walking on campus.',
    is_verified: true,
    created_at: '2026-12-01',
  },
];

export const MOCK_CART_ITEMS = [
  {
    id: 1,
    product: MOCK_PRODUCTS[0], // Studio Wireless ANC Headphones
    selected_variant: 'Matte Black',
    quantity: 1,
  },
  {
    id: 2,
    product: MOCK_PRODUCTS[1], // Minimalist Slate Hoodie
    selected_variant: 'L',
    quantity: 2,
  },
];

export const MOCK_WISHLIST_IDS = [103, 104, 105];

export const MOCK_ORDERS = [
  {
    id: 'ORD-2026-841',
    created_at: '2026-11-28',
    status: 'Delivered',
    payment_method: 'Cash on Delivery',
    shipping_address: 'Hostel Block B, University of the Punjab, Lahore',
    total_amount: 14700,
    items: [
      {
        product_id: 103,
        name: 'Velocity Runner Sneakers',
        variant: '42',
        quantity: 1,
        unit_price: 8900,
        image_url: MOCK_PRODUCTS[2].image_url,
      },
      {
        product_id: 106,
        name: 'Everyday Urban Backpack (22L)',
        variant: 'Charcoal',
        quantity: 1,
        unit_price: 5600,
        image_url: MOCK_PRODUCTS[5].image_url,
      },
    ],
  },
  {
    id: 'ORD-2026-905',
    created_at: '2026-12-02',
    status: 'Processing',
    payment_method: 'Debit / Credit Card',
    shipping_address: 'Hostel Block B, University of the Punjab, Lahore',
    total_amount: 15800,
    items: [
      {
        product_id: 105,
        name: 'Mechanical Keychron TKL Keyboard',
        variant: 'Brown Switch',
        quantity: 1,
        unit_price: 15800,
        image_url: MOCK_PRODUCTS[4].image_url,
      },
    ],
  },
];

// Helper to format PKR prices consistently across all screens
export const formatPrice = (amount) => {
  return `Rs. ${amount.toLocaleString('en-PK')}`;
};