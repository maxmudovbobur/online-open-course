// ==================== MAHSULOTLAR ====================
export let products = [];

// ========== 1. SMARTPHONES (60 ta) ==========
const smartphoneBrands = ['Apple', 'Samsung', 'Google', 'Xiaomi', 'OnePlus', 'Huawei', 'Sony', 'Nothing'];
const smartphoneModels = ['iPhone', 'Galaxy', 'Pixel', 'Mi', 'Nord', 'P series', 'Xperia', 'Phone'];
for (let i = 1; i <= 60; i++) {
  const brand = smartphoneBrands[i % smartphoneBrands.length];
  const model = smartphoneModels[i % smartphoneModels.length];
  const price = 299 + (i * 15);
  products.push({
    id: i,
    name: `${brand} ${model} ${Math.floor(i / 10) + 1}${i % 5 === 0 ? ' Pro' : i % 3 === 0 ? ' Ultra' : ' Max'}`,
    brand: brand,
    price: price,
    originalPrice: price + 120,
    discount: Math.floor(Math.random() * 30) + 5,
    image: `https://picsum.photos/id/${(i % 100) + 20}/400/400`,
    category: 'Smartphones',
    isFeatured: i < 15,
    isNew: i < 25,
    isTrending: i > 20 && i < 40,
    isBestseller: i > 35 && i < 55,
    rating: 3.5 + (Math.random() * 1.5),
    reviews: Math.floor(Math.random() * 8000) + 100,
    stock: Math.floor(Math.random() * 300) + 10,
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
  });
}

// ========== 2. LAPTOPS (50 ta) ==========
const laptopBrands = ['Apple', 'Dell', 'HP', 'Lenovo', 'Asus', 'Acer', 'MSI', 'Razer'];
for (let i = 61; i <= 110; i++) {
  const brand = laptopBrands[i % laptopBrands.length];
  const price = 499 + (i * 12);
  products.push({
    id: i,
    name: `${brand} ${i % 3 === 0 ? 'Pro' : i % 5 === 0 ? 'Ultra' : 'Air'} ${Math.floor(i / 10)}`,
    brand: brand,
    price: price,
    originalPrice: price + 200,
    discount: Math.floor(Math.random() * 25) + 5,
    image: `https://picsum.photos/id/${(i % 100) + 50}/400/400`,
    category: 'Laptops',
    isFeatured: i < 70,
    isNew: i < 80,
    isTrending: i > 75 && i < 95,
    isBestseller: i > 90 && i < 110,
    rating: 3.8 + (Math.random() * 1.2),
    reviews: Math.floor(Math.random() * 5000) + 50,
    stock: Math.floor(Math.random() * 150) + 5,
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
  });
}

// ========== 3. AUDIO (50 ta) ==========
const audioBrands = ['Sony', 'Bose', 'JBL', 'Apple', 'Samsung', 'Sennheiser', 'Audio-Technica', 'Beats'];
const audioTypes = ['Headphones', 'Earbuds', 'Speakers', 'Soundbar', 'Amp', 'DAC'];
for (let i = 111; i <= 160; i++) {
  const brand = audioBrands[i % audioBrands.length];
  const type = audioTypes[i % audioTypes.length];
  const price = 29 + (i * 2);
  products.push({
    id: i,
    name: `${brand} ${type} ${Math.floor(i / 20) + 1}`,
    brand: brand,
    price: price,
    originalPrice: price + 50,
    discount: Math.floor(Math.random() * 35) + 10,
    image: `https://picsum.photos/id/${(i % 100) + 80}/400/400`,
    category: 'Audio',
    isFeatured: i < 120,
    isNew: i < 130,
    isTrending: i > 125 && i < 145,
    isBestseller: i > 140 && i < 160,
    rating: 4.0 + (Math.random() * 1.0),
    reviews: Math.floor(Math.random() * 10000) + 200,
    stock: Math.floor(Math.random() * 600) + 20,
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
  });
}

// ========== 4. WEARABLES (40 ta) ==========
const wearableBrands = ['Apple', 'Samsung', 'Garmin', 'Fitbit', 'Xiaomi', 'Amazfit', 'Huawei', 'Google'];
for (let i = 161; i <= 200; i++) {
  const brand = wearableBrands[i % wearableBrands.length];
  const price = 99 + (i * 3);
  products.push({
    id: i,
    name: `${brand} Watch ${Math.floor(i / 20) + 1}`,
    brand: brand,
    price: price,
    originalPrice: price + 70,
    discount: Math.floor(Math.random() * 20) + 5,
    image: `https://picsum.photos/id/${(i % 100) + 110}/400/400`,
    category: 'Wearables',
    isFeatured: i < 170,
    isNew: i < 180,
    isTrending: i > 175 && i < 195,
    isBestseller: i > 190 && i < 210,
    rating: 4.1 + (Math.random() * 0.9),
    reviews: Math.floor(Math.random() * 6000) + 100,
    stock: Math.floor(Math.random() * 400) + 10,
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
  });
}

// ========== 5. GAMING (40 ta) ==========
const gamingBrands = ['Sony', 'Microsoft', 'Nintendo', 'Razer', 'Corsair', 'Logitech', 'SteelSeries', 'HyperX'];
const gamingTypes = ['PS5', 'Xbox Series X', 'Switch', 'Gaming Mouse', 'Keyboard', 'Controller', 'Headset', 'Monitor'];
for (let i = 201; i <= 240; i++) {
  const brand = gamingBrands[i % gamingBrands.length];
  const type = gamingTypes[i % gamingTypes.length];
  const price = 29 + (i * 4);
  products.push({
    id: i,
    name: `${brand} ${type} ${Math.floor(i / 30) + 1}`,
    brand: brand,
    price: price,
    originalPrice: price + 40,
    discount: Math.floor(Math.random() * 30) + 10,
    image: `https://picsum.photos/id/${(i % 100) + 140}/400/400`,
    category: 'Gaming',
    isFeatured: i < 210,
    isNew: i < 220,
    isTrending: i > 215 && i < 235,
    isBestseller: i > 230 && i < 250,
    rating: 4.2 + (Math.random() * 0.8),
    reviews: Math.floor(Math.random() * 12000) + 500,
    stock: Math.floor(Math.random() * 250) + 5,
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
  });
}

// ========== 6. DRONES (30 ta) ==========
const droneBrands = ['DJI', 'Autel', 'Parrot', 'Holy Stone', 'Ryze', 'Hubsan', 'Yuneec', 'PowerVision'];
for (let i = 241; i <= 270; i++) {
  const brand = droneBrands[i % droneBrands.length];
  const price = 199 + (i * 6);
  products.push({
    id: i,
    name: `${brand} Drone ${Math.floor(i / 20) + 1}`,
    brand: brand,
    price: price,
    originalPrice: price + 120,
    discount: Math.floor(Math.random() * 25) + 5,
    image: `https://picsum.photos/id/${(i % 100) + 170}/400/400`,
    category: 'Drones',
    isFeatured: i < 250,
    isNew: i < 260,
    isTrending: i > 255 && i < 270,
    isBestseller: i > 265 && i < 285,
    rating: 4.3 + (Math.random() * 0.7),
    reviews: Math.floor(Math.random() * 3000) + 50,
    stock: Math.floor(Math.random() * 80) + 5,
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
  });
}

// ========== 7. ACCESSORIES (50 ta) ==========
const accessoryBrands = ['Samsung', 'Logitech', 'Anker', 'Belkin', 'Apple', 'Spigen', 'OtterBox', 'Nomad'];
const accessoryTypes = ['Charger', 'Case', 'Cable', 'Adapter', 'Stand', 'Hub', 'Mount', 'Screen Protector'];
for (let i = 271; i <= 320; i++) {
  const brand = accessoryBrands[i % accessoryBrands.length];
  const type = accessoryTypes[i % accessoryTypes.length];
  const price = 9 + (i * 1);
  products.push({
    id: i,
    name: `${brand} ${type} ${Math.floor(i / 40) + 1}`,
    brand: brand,
    price: price,
    originalPrice: price + 20,
    discount: Math.floor(Math.random() * 40) + 10,
    image: `https://picsum.photos/id/${(i % 100) + 200}/400/400`,
    category: 'Accessories',
    isFeatured: i < 280,
    isNew: i < 290,
    isTrending: i > 285 && i < 305,
    isBestseller: i > 300 && i < 320,
    rating: 4.0 + (Math.random() * 1.0),
    reviews: Math.floor(Math.random() * 18000) + 1000,
    stock: Math.floor(Math.random() * 1200) + 50,
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
  });
}

// ========== 8. FASHION (40 ta) ==========
const fashionBrands = ['Nike', 'Adidas', 'Zara', 'H&M', 'Gucci', 'Prada', 'LV', 'Armani'];
const fashionItems = [
  "T-Shirt", "Jeans", "Jacket", "Hoodie", "Dress", "Skirt", "Shirt", "Sweater",
  "Shorts", "Pants", "Blazer", "Coat", "Sweatshirt", "Trousers", "Joggers", "Vest"
];
for (let i = 0; i < fashionItems.length; i++) {
  for (let j = 0; j < 3; j++) {
    const id = 3201 + i * 3 + j;
    const brand = fashionBrands[(i + j) % fashionBrands.length];
    const price = 19 + (i * 5) + (j * 10);
    products.push({
      id: id,
      name: `${brand} ${fashionItems[i]} ${j === 0 ? 'Classic' : j === 1 ? 'Premium' : 'Limited'}`,
      brand: brand,
      price: price,
      originalPrice: price + 25,
      discount: Math.floor(Math.random() * 35) + 10,
      image: `https://picsum.photos/id/${(id % 100) + 20}/400/400`,
      category: 'Fashion',
      isFeatured: id < 3220,
      isNew: id < 3230,
      rating: 4.2 + (Math.random() * 0.8),
      reviews: Math.floor(Math.random() * 5000) + 100,
      stock: Math.floor(Math.random() * 300) + 20,
      createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
    });
  }
}

// ========== 9. HOME & LIVING (35 ta) ==========
const homeBrands = ['IKEA', 'HomeGoods', 'Philips', 'Ninja', 'Brooklinen', 'Dyson', 'KitchenAid', 'Samsung'];
const homeItems = [
  "Sofa", "Table", "Chair", "Lamp", "Vase", "Cookware", "Blender", "Bed Sheet",
  "Comforter", "Pillow", "Curtains", "Rug", "Mirror", "Clock", "Plant Pot", "Bookshelf",
  "Desk", "Drawer", "Cabinet", "Nightstand"
];
for (let i = 0; i < homeItems.length; i++) {
  const id = 3401 + i;
  const brand = homeBrands[i % homeBrands.length];
  const price = 29 + (i * 15);
  products.push({
    id: id,
    name: `${brand} ${homeItems[i]} ${Math.floor(i / 5) + 1}`,
    brand: brand,
    price: price,
    originalPrice: price + 35,
    discount: Math.floor(Math.random() * 25) + 5,
    image: `https://picsum.photos/id/${(id % 100) + 35}/400/400`,
    category: 'Home & Living',
    isFeatured: id < 3420,
    isNew: id < 3430,
    rating: 4.4 + (Math.random() * 0.6),
    reviews: Math.floor(Math.random() * 3000) + 50,
    stock: Math.floor(Math.random() * 150) + 10,
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
  });
}

// ========== 10. SPORTS (30 ta) ==========
const sportsBrands = ['Nike', 'Adidas', 'Under Armour', 'Lululemon', 'Bowflex', 'Peloton', 'Garmin', 'Fitbit'];
const sportsItems = [
  "Yoga Mat", "Dumbbell Set", "Treadmill", "Sports T-Shirt", "Running Shoes",
  "Training Shoes", "Water Bottle", "Gym Bag", "Resistance Bands", "Jump Rope",
  "Boxing Gloves", "Punching Bag", "Foam Roller", "Fitness Tracker", "Heart Rate Monitor"
];
for (let i = 0; i < sportsItems.length; i++) {
  const id = 3601 + i;
  const brand = sportsBrands[i % sportsBrands.length];
  const price = 15 + (i * 12);
  products.push({
    id: id,
    name: `${brand} ${sportsItems[i]}`,
    brand: brand,
    price: price,
    originalPrice: price + 25,
    discount: Math.floor(Math.random() * 30) + 5,
    image: `https://picsum.photos/id/${(id % 100) + 47}/400/400`,
    category: 'Sports',
    isFeatured: id < 3615,
    isNew: id < 3625,
    rating: 4.5 + (Math.random() * 0.5),
    reviews: Math.floor(Math.random() * 2500) + 50,
    stock: Math.floor(Math.random() * 400) + 20,
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
  });
}

// ========== 11. TVs & MONITORS (30 ta) ==========
const displayBrands = ['Samsung', 'LG', 'Sony', 'TCL', 'Hisense', 'Dell', 'LG', 'Asus'];
for (let i = 3801; i <= 3830; i++) {
  const brand = displayBrands[i % displayBrands.length];
  const isTV = i % 2 === 0;
  const price = 299 + (i * 10);
  products.push({
    id: i,
    name: `${brand} ${isTV ? `${Math.floor(i / 10) + 32}" 4K Smart TV` : `${Math.floor(i / 5) + 24}" Gaming Monitor`}`,
    brand: brand,
    price: price,
    originalPrice: price + 150,
    discount: Math.floor(Math.random() * 20) + 5,
    image: `https://picsum.photos/id/${(i % 100) + 60}/400/400`,
    category: 'Electronics',
    isFeatured: i < 3815,
    isNew: i < 3820,
    rating: 4.3 + (Math.random() * 0.7),
    reviews: Math.floor(Math.random() * 3500) + 100,
    stock: Math.floor(Math.random() * 100) + 10,
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
  });
}

// ========== 12. CAMERAS & PHOTOGRAPHY (25 ta) ==========
const cameraBrands = ['Canon', 'Nikon', 'Sony', 'Fujifilm', 'Panasonic', 'GoPro', 'DJI', 'Leica'];
for (let i = 3901; i <= 3925; i++) {
  const brand = cameraBrands[i % cameraBrands.length];
  const price = 399 + (i * 15);
  products.push({
    id: i,
    name: `${brand} ${i % 3 === 0 ? 'Mirrorless' : i % 5 === 0 ? 'DSLR' : 'Action Camera'} ${Math.floor(i / 10) + 1}`,
    brand: brand,
    price: price,
    originalPrice: price + 180,
    discount: Math.floor(Math.random() * 20) + 5,
    image: `https://picsum.photos/id/${(i % 100) + 80}/400/400`,
    category: 'Photography',
    isFeatured: i < 3910,
    isNew: i < 3915,
    rating: 4.6 + (Math.random() * 0.4),
    reviews: Math.floor(Math.random() * 2000) + 100,
    stock: Math.floor(Math.random() * 60) + 5,
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
  });
}

// ========== 13. SMART HOME (20 ta) ==========
const smartHomeBrands = ['Amazon', 'Google', 'Apple', 'Philips', 'Hue', 'Ring', 'Nest', 'Ecobee'];
for (let i = 4001; i <= 4020; i++) {
  const brand = smartHomeBrands[i % smartHomeBrands.length];
  const price = 49 + (i * 5);
  products.push({
    id: i,
    name: `${brand} ${i % 4 === 0 ? 'Smart Speaker' : i % 5 === 0 ? 'Smart Bulb' : i % 3 === 0 ? 'Smart Plug' : 'Smart Camera'}`,
    brand: brand,
    price: price,
    originalPrice: price + 40,
    discount: Math.floor(Math.random() * 25) + 5,
    image: `https://picsum.photos/id/${(i % 100) + 90}/400/400`,
    category: 'Smart Home',
    isFeatured: i < 4010,
    isNew: i < 4015,
    rating: 4.4 + (Math.random() * 0.6),
    reviews: Math.floor(Math.random() * 4000) + 200,
    stock: Math.floor(Math.random() * 200) + 20,
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
  });
}

// ========== 14. TABLETS (20 ta) ==========
const tabletBrands = ['Apple', 'Samsung', 'Lenovo', 'Microsoft', 'Huawei', 'Amazon', 'Google', 'Xiaomi'];
for (let i = 4101; i <= 4120; i++) {
  const brand = tabletBrands[i % tabletBrands.length];
  const price = 199 + (i * 8);
  products.push({
    id: i,
    name: `${brand} ${brand === 'Apple' ? 'iPad' : brand === 'Microsoft' ? 'Surface' : 'Tab'} ${Math.floor(i / 10) + 1}`,
    brand: brand,
    price: price,
    originalPrice: price + 100,
    discount: Math.floor(Math.random() * 20) + 5,
    image: `https://picsum.photos/id/${(i % 100) + 100}/400/400`,
    category: 'Tablets',
    isFeatured: i < 4110,
    isNew: i < 4115,
    rating: 4.3 + (Math.random() * 0.7),
    reviews: Math.floor(Math.random() * 3000) + 100,
    stock: Math.floor(Math.random() * 120) + 10,
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
  });
}

// ========== 15. PRINTING & SCANNING (15 ta) ==========
for (let i = 4201; i <= 4215; i++) {
  const brands = ['HP', 'Canon', 'Epson', 'Brother', 'Xerox'];
  const brand = brands[i % brands.length];
  const price = 89 + (i * 6);
  products.push({
    id: i,
    name: `${brand} ${i % 3 === 0 ? 'All-in-One Printer' : i % 5 === 0 ? 'Photo Printer' : 'Laser Printer'}`,
    brand: brand,
    price: price,
    originalPrice: price + 50,
    discount: Math.floor(Math.random() * 20) + 5,
    image: `https://picsum.photos/id/${(i % 100) + 110}/400/400`,
    category: 'Electronics',
    isFeatured: i < 4210,
    isNew: i < 4215,
    rating: 4.2 + (Math.random() * 0.8),
    reviews: Math.floor(Math.random() * 1500) + 50,
    stock: Math.floor(Math.random() * 80) + 10,
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
  });
}

// ========== 16. NETWORKING (15 ta) ==========
for (let i = 4301; i <= 4315; i++) {
  const brands = ['TP-Link', 'Netgear', 'Asus', 'Linksys', 'Ubiquiti'];
  const brand = brands[i % brands.length];
  const price = 39 + (i * 4);
  products.push({
    id: i,
    name: `${brand} ${i % 3 === 0 ? 'WiFi 6 Router' : i % 5 === 0 ? 'Mesh System' : 'Gaming Router'}`,
    brand: brand,
    price: price,
    originalPrice: price + 30,
    discount: Math.floor(Math.random() * 20) + 5,
    image: `https://picsum.photos/id/${(i % 100) + 120}/400/400`,
    category: 'Accessories',
    isFeatured: i < 4310,
    isNew: i < 4315,
    rating: 4.3 + (Math.random() * 0.7),
    reviews: Math.floor(Math.random() * 2000) + 100,
    stock: Math.floor(Math.random() * 150) + 20,
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
  });
}

// ========== 17. STORAGE (15 ta) ==========
for (let i = 4401; i <= 4415; i++) {
  const brands = ['Samsung', 'Western Digital', 'Seagate', 'SanDisk', 'Crucial'];
  const brand = brands[i % brands.length];
  const price = 49 + (i * 8);
  products.push({
    id: i,
    name: `${brand} ${i % 3 === 0 ? '1TB Portable SSD' : i % 5 === 0 ? '2TB External HDD' : '512GB USB Drive'}`,
    brand: brand,
    price: price,
    originalPrice: price + 40,
    discount: Math.floor(Math.random() * 20) + 5,
    image: `https://picsum.photos/id/${(i % 100) + 130}/400/400`,
    category: 'Accessories',
    isFeatured: i < 4410,
    isNew: i < 4415,
    rating: 4.5 + (Math.random() * 0.5),
    reviews: Math.floor(Math.random() * 3000) + 200,
    stock: Math.floor(Math.random() * 200) + 30,
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
  });
}

// ========== 18. TOYS & GAMES (20 ta) ==========
for (let i = 4501; i <= 4520; i++) {
  const brands = ['LEGO', 'Hasbro', 'Mattel', 'Bandai', 'Nerf'];
  const brand = brands[i % brands.length];
  const price = 19 + (i * 3);
  products.push({
    id: i,
    name: `${brand} ${i % 4 === 0 ? 'Building Set' : i % 5 === 0 ? 'Action Figure' : 'Board Game'}`,
    brand: brand,
    price: price,
    originalPrice: price + 20,
    discount: Math.floor(Math.random() * 25) + 5,
    image: `https://picsum.photos/id/${(i % 100) + 140}/400/400`,
    category: 'Gaming',
    isFeatured: i < 4510,
    isNew: i < 4515,
    rating: 4.4 + (Math.random() * 0.6),
    reviews: Math.floor(Math.random() * 2000) + 100,
    stock: Math.floor(Math.random() * 250) + 30,
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
  });
}

// ==================== KATEGORIYALAR ====================
export const categories = [
  { id: "all", name: "All Products", icon: "🎯", count: products.length },
  { id: "Electronics", name: "Electronics", icon: "📱", count: products.filter(p => ['Smartphones', 'Laptops', 'Audio', 'Wearables', 'Gaming', 'Drones', 'Accessories', 'Electronics', 'TVs', 'Monitors', 'Cameras', 'Photography', 'Smart Home', 'Tablets'].includes(p.category)).length },
  { id: "Fashion", name: "Fashion", icon: "👕", count: products.filter(p => p.category === 'Fashion').length },
  { id: "Home & Living", name: "Home & Living", icon: "🏠", count: products.filter(p => p.category === 'Home & Living').length },
  { id: "Sports", name: "Sports", icon: "⚽", count: products.filter(p => p.category === 'Sports').length },
  { id: "Smartphones", name: "Smartphones", icon: "📱", count: products.filter(p => p.category === 'Smartphones').length },
  { id: "Laptops", name: "Laptops", icon: "💻", count: products.filter(p => p.category === 'Laptops').length },
  { id: "Audio", name: "Audio", icon: "🎧", count: products.filter(p => p.category === 'Audio').length },
  { id: "Wearables", name: "Wearables", icon: "⌚", count: products.filter(p => p.category === 'Wearables').length },
  { id: "Gaming", name: "Gaming", icon: "🎮", count: products.filter(p => p.category === 'Gaming').length },
  { id: "Drones", name: "Drones", icon: "🚁", count: products.filter(p => p.category === 'Drones').length },
  { id: "Accessories", name: "Accessories", icon: "🔌", count: products.filter(p => p.category === 'Accessories').length },
  { id: "Photography", name: "Photography", icon: "📷", count: products.filter(p => p.category === 'Photography').length },
  { id: "Smart Home", name: "Smart Home", icon: "🏠", count: products.filter(p => p.category === 'Smart Home').length },
  { id: "Tablets", name: "Tablets", icon: "📟", count: products.filter(p => p.category === 'Tablets').length }
];

// ==================== HELPER FUNCTIONS ====================
export const getProductsByCategory = (category) => {
  if (category === 'all') return products;
  if (category === 'Electronics') {
    return products.filter(p => ['Smartphones', 'Laptops', 'Audio', 'Wearables', 'Gaming', 'Drones', 'Accessories', 'Electronics', 'Photography', 'Smart Home', 'Tablets'].includes(p.category));
  }
  return products.filter(p => p.category === category);
};

export const searchProducts = (query) => {
  const searchTerm = query.toLowerCase();
  return products.filter(p => 
    p.name.toLowerCase().includes(searchTerm) ||
    p.brand?.toLowerCase().includes(searchTerm) ||
    p.category?.toLowerCase().includes(searchTerm)
  );
};

export const getPriceRange = () => {
  const prices = products.map(p => p.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
};

export const stats = {
  totalProducts: products.length,
  totalCategories: categories.length,
  totalBrands: [...new Set(products.map(p => p.brand))].length,
  averageRating: (products.reduce((sum, p) => sum + p.rating, 0) / products.length).toFixed(1),
  priceRange: getPriceRange(),
};

export const getProductsByMegaMenu = (categoryName, subCategory = null) => {
  let filtered = getProductsByCategory(categoryName);
  if (subCategory && subCategory !== 'all') {
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(subCategory.toLowerCase()) ||
      p.category.toLowerCase().includes(subCategory.toLowerCase())
    );
  }
  return filtered;
};

console.log("✅ MAHSULOTLAR YUKLANDI!");
console.log("📦 Jami mahsulotlar:", products.length);
console.log("📱 Smartphones:", products.filter(p => p.category === 'Smartphones').length);
console.log("💻 Laptops:", products.filter(p => p.category === 'Laptops').length);
console.log("🎧 Audio:", products.filter(p => p.category === 'Audio').length);
console.log("⌚ Wearables:", products.filter(p => p.category === 'Wearables').length);
console.log("🎮 Gaming:", products.filter(p => p.category === 'Gaming').length);
console.log("🚁 Drones:", products.filter(p => p.category === 'Drones').length);
console.log("🔌 Accessories:", products.filter(p => p.category === 'Accessories').length);
console.log("👕 Fashion:", products.filter(p => p.category === 'Fashion').length);
console.log("🏠 Home & Living:", products.filter(p => p.category === 'Home & Living').length);
console.log("⚽ Sports:", products.filter(p => p.category === 'Sports').length);
console.log("📷 Photography:", products.filter(p => p.category === 'Photography').length);
console.log("🏠 Smart Home:", products.filter(p => p.category === 'Smart Home').length);
console.log("📟 Tablets:", products.filter(p => p.category === 'Tablets').length);