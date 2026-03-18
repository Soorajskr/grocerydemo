// ══════════════════════════════════════════════════
// STEP 2: Run this ONCE to seed your Firebase database
// Paste this in browser console after logging in as admin
// OR run via Node.js script
// ══════════════════════════════════════════════════

// Default products to upload to Firebase
export const DEFAULT_PRODUCTS = [
  // VEGETABLES
  { name: 'Tomato', category: 'Vegetables', price: 40, unit: 'kg', image: '🍅', inStock: true, popular: true, description: 'Fresh red tomatoes' },
  { name: 'Onion', category: 'Vegetables', price: 35, unit: 'kg', image: '🧅', inStock: true, popular: true, description: 'Fresh onions' },
  { name: 'Potato', category: 'Vegetables', price: 30, unit: 'kg', image: '🥔', inStock: true, popular: true, description: 'Fresh potatoes' },
  { name: 'Carrot', category: 'Vegetables', price: 50, unit: 'kg', image: '🥕', inStock: true, popular: false, description: 'Fresh carrots' },
  { name: 'Cabbage', category: 'Vegetables', price: 25, unit: 'piece', image: '🥬', inStock: true, popular: false, description: 'Fresh cabbage' },
  { name: 'Spinach', category: 'Vegetables', price: 20, unit: 'bunch', image: '🥦', inStock: true, popular: false, description: 'Fresh spinach' },
  { name: 'Bitter Gourd', category: 'Vegetables', price: 60, unit: 'kg', image: '🫑', inStock: true, popular: false, description: 'Fresh bitter gourd' },
  { name: 'Brinjal', category: 'Vegetables', price: 45, unit: 'kg', image: '🍆', inStock: true, popular: false, description: 'Fresh brinjal' },
  { name: 'Drumstick', category: 'Vegetables', price: 30, unit: 'bunch', image: '🌿', inStock: true, popular: false, description: 'Fresh drumsticks' },
  { name: 'Cucumber', category: 'Vegetables', price: 30, unit: 'kg', image: '🥒', inStock: true, popular: false, description: 'Fresh cucumbers' },

  // FRUITS
  { name: 'Banana', category: 'Fruits', price: 50, unit: 'dozen', image: '🍌', inStock: true, popular: true, description: 'Fresh bananas' },
  { name: 'Apple', category: 'Fruits', price: 180, unit: 'kg', image: '🍎', inStock: true, popular: true, description: 'Fresh red apples' },
  { name: 'Mango', category: 'Fruits', price: 120, unit: 'kg', image: '🥭', inStock: true, popular: true, description: 'Sweet mangoes' },
  { name: 'Papaya', category: 'Fruits', price: 40, unit: 'piece', image: '🍐', inStock: true, popular: false, description: 'Fresh papaya' },
  { name: 'Watermelon', category: 'Fruits', price: 25, unit: 'piece', image: '🍉', inStock: true, popular: false, description: 'Fresh watermelon' },
  { name: 'Coconut', category: 'Fruits', price: 30, unit: 'piece', image: '🥥', inStock: true, popular: true, description: 'Fresh coconuts' },
  { name: 'Pineapple', category: 'Fruits', price: 60, unit: 'piece', image: '🍍', inStock: true, popular: false, description: 'Fresh pineapple' },
  { name: 'Grapes', category: 'Fruits', price: 120, unit: 'kg', image: '🍇', inStock: true, popular: false, description: 'Fresh grapes' },

  // RICE & GRAINS
  { name: 'Rice (Matta)', category: 'Rice & Grains', price: 65, unit: 'kg', image: '🌾', inStock: true, popular: true, description: 'Kerala Matta rice' },
  { name: 'Rice (Basmati)', category: 'Rice & Grains', price: 120, unit: 'kg', image: '🌾', inStock: true, popular: true, description: 'Premium Basmati rice' },
  { name: 'Wheat Flour', category: 'Rice & Grains', price: 45, unit: 'kg', image: '🌿', inStock: true, popular: true, description: 'Whole wheat flour' },
  { name: 'Rava', category: 'Rice & Grains', price: 40, unit: 'kg', image: '🌾', inStock: true, popular: false, description: 'Fine semolina' },
  { name: 'Poha', category: 'Rice & Grains', price: 55, unit: 'kg', image: '🌾', inStock: true, popular: false, description: 'Flattened rice' },

  // PULSES
  { name: 'Toor Dal', category: 'Pulses & Lentils', price: 140, unit: 'kg', image: '🫘', inStock: true, popular: true, description: 'Split pigeon peas' },
  { name: 'Moong Dal', category: 'Pulses & Lentils', price: 120, unit: 'kg', image: '🫘', inStock: true, popular: true, description: 'Split green gram' },
  { name: 'Chana Dal', category: 'Pulses & Lentils', price: 110, unit: 'kg', image: '🫘', inStock: true, popular: false, description: 'Split Bengal gram' },
  { name: 'Urad Dal', category: 'Pulses & Lentils', price: 130, unit: 'kg', image: '🫘', inStock: true, popular: false, description: 'Black lentils' },
  { name: 'Rajma', category: 'Pulses & Lentils', price: 150, unit: 'kg', image: '🫘', inStock: true, popular: false, description: 'Kidney beans' },

  // DAIRY
  { name: 'Milk', category: 'Dairy & Eggs', price: 28, unit: '500ml', image: '🥛', inStock: true, popular: true, description: 'Fresh full cream milk' },
  { name: 'Curd', category: 'Dairy & Eggs', price: 35, unit: '500g', image: '🥛', inStock: true, popular: true, description: 'Fresh set curd' },
  { name: 'Butter', category: 'Dairy & Eggs', price: 55, unit: '100g', image: '🧈', inStock: true, popular: false, description: 'Amul butter' },
  { name: 'Paneer', category: 'Dairy & Eggs', price: 80, unit: '200g', image: '🧀', inStock: true, popular: true, description: 'Fresh paneer' },
  { name: 'Eggs', category: 'Dairy & Eggs', price: 80, unit: 'dozen', image: '🥚', inStock: true, popular: true, description: 'Farm fresh eggs' },
  { name: 'Ghee', category: 'Dairy & Eggs', price: 550, unit: 'kg', image: '🫙', inStock: true, popular: true, description: 'Pure cow ghee' },

  // SPICES
  { name: 'Turmeric Powder', category: 'Spices & Masala', price: 60, unit: '100g', image: '🌶️', inStock: true, popular: true, description: 'Pure turmeric powder' },
  { name: 'Chilli Powder', category: 'Spices & Masala', price: 80, unit: '100g', image: '🌶️', inStock: true, popular: true, description: 'Red chilli powder' },
  { name: 'Coriander Powder', category: 'Spices & Masala', price: 50, unit: '100g', image: '🌿', inStock: true, popular: false, description: 'Fresh coriander powder' },
  { name: 'Garam Masala', category: 'Spices & Masala', price: 70, unit: '100g', image: '🌶️', inStock: true, popular: true, description: 'Mixed spice blend' },
  { name: 'Mustard Seeds', category: 'Spices & Masala', price: 40, unit: '100g', image: '🌰', inStock: true, popular: false, description: 'Black mustard seeds' },
  { name: 'Coconut Oil', category: 'Spices & Masala', price: 200, unit: 'litre', image: '🫙', inStock: true, popular: true, description: 'Pure coconut oil' },

  // DAILY ESSENTIALS
  { name: 'Sugar', category: 'Daily Essentials', price: 45, unit: 'kg', image: '🍬', inStock: true, popular: true, description: 'White refined sugar' },
  { name: 'Salt', category: 'Daily Essentials', price: 20, unit: 'kg', image: '🧂', inStock: true, popular: true, description: 'Iodized salt' },
  { name: 'Tea Powder', category: 'Daily Essentials', price: 80, unit: '250g', image: '🍵', inStock: true, popular: true, description: 'CTC tea powder' },
  { name: 'Coffee Powder', category: 'Daily Essentials', price: 120, unit: '200g', image: '☕', inStock: true, popular: false, description: 'Bru coffee powder' },
  { name: 'Bread', category: 'Daily Essentials', price: 40, unit: 'loaf', image: '🍞', inStock: true, popular: true, description: 'Fresh white bread' },
  { name: 'Biscuits', category: 'Daily Essentials', price: 30, unit: 'pack', image: '🍪', inStock: true, popular: false, description: 'Parle-G biscuits' },

  // SNACKS
  { name: 'Chips', category: 'Snacks', price: 20, unit: 'pack', image: '🥔', inStock: true, popular: true, description: 'Lays potato chips' },
  { name: 'Namkeen', category: 'Snacks', price: 30, unit: 'pack', image: '🥨', inStock: true, popular: false, description: 'Mixed namkeen' },
  { name: 'Noodles', category: 'Snacks', price: 15, unit: 'pack', image: '🍜', inStock: true, popular: true, description: 'Maggi noodles' },

  // BEVERAGES
  { name: 'Mango Juice', category: 'Beverages', price: 40, unit: 'litre', image: '🥤', inStock: true, popular: true, description: 'Frooti mango juice' },
  { name: 'Water Bottle', category: 'Beverages', price: 20, unit: '1 litre', image: '💧', inStock: true, popular: true, description: 'Mineral water' },
  { name: 'Soft Drink', category: 'Beverages', price: 45, unit: '750ml', image: '🥤', inStock: true, popular: false, description: 'Pepsi / Coke' },
]

export const DEFAULT_SETTINGS = {
  shopName: 'FreshMart Grocery',
  tagline: 'Fresh & Fast Delivery',
  phone: '9742481884',
  address: 'Main Road, Near Bus Stand, Payyanur, Kannur — 670307',
  hours: '7AM – 10PM Daily',
  deliveryTime: '1–2 Hours',
  freeDeliveryAbove: 300,
  offerBanner: true,
  offerTitle: '🎉 Grand Opening Offer — 10% Off on First Order!',
  offerDesc: 'Use code FRESH10 at checkout. Valid on all orders above ₹200.',
  notice: false,
  noticeText: '',
  deliveryAreas: 'Payyanur, Ezhimala, Anthoor, Sreekandapuram',
}
