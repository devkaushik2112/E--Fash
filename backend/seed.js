const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const User = require('./models/User');

dotenv.config();

const products = [
  {
    name: "Classic Fit Cotton Shirt",
    brand: "Allen Solly",
    description: "Premium quality cotton shirt with classic fit. Perfect for formal and casual occasions. Features a spread collar and full button placket.",
    category: "men",
    price: 1999,
    discount: 40,
    rating: 4.3,
    stock: 50,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["white", "blue", "black"],
    material: "100% Cotton",
    careInstructions: "Machine wash cold. Do not bleach. Tumble dry low.",
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500",
      "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=500"
    ],
    reviews: []
  },
  {
    name: "Slim Fit Denim Jeans",
    brand: "Levi's",
    description: "Classic slim fit jeans with stretch denim for comfort. Features a mid-rise waist and five-pocket styling.",
    category: "men",
    price: 2999,
    discount: 30,
    rating: 4.5,
    stock: 75,
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["blue", "black", "grey"],
    material: "98% Cotton, 2% Elastane",
    careInstructions: "Machine wash cold with like colors. Do not bleach.",
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
      "https://images.unsplash.com/photo-1475178626620-a4d074967452?w=500"
    ],
    reviews: []
  },
  {
    name: "Casual Polo T-Shirt",
    brand: "US Polo",
    description: "Comfortable polo t-shirt with ribbed collar and cuffs. Perfect for casual outings and sports activities.",
    category: "men",
    price: 1299,
    discount: 25,
    rating: 4.2,
    stock: 100,
    sizes: ["S", "M", "L", "XL"],
    colors: ["navy", "red", "white", "green"],
    material: "100% Cotton Pique",
    careInstructions: "Machine wash warm. Do not iron decoration.",
    images: [
      "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500",
      "https://images.unsplash.com/photo-1626497764746-6dc36546b388?w=500"
    ],
    reviews: []
  },
  {
    name: "Formal Blazer",
    brand: "Raymond",
    description: "Premium wool blend blazer with notch lapel. Perfect for business meetings and formal events.",
    category: "men",
    price: 5999,
    discount: 35,
    rating: 4.6,
    stock: 30,
    sizes: ["38", "40", "42", "44"],
    colors: ["black", "navy", "grey"],
    material: "70% Wool, 30% Polyester",
    careInstructions: "Dry clean only.",
    images: [
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500",
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=500"
    ],
    reviews: []
  },
  {
    name: "Sports Track Pants",
    brand: "Adidas",
    description: "Comfortable track pants with elastic waistband and zippered pockets. Ideal for workouts and casual wear.",
    category: "men",
    price: 1799,
    discount: 20,
    rating: 4.4,
    stock: 80,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["black", "navy", "grey"],
    material: "100% Polyester",
    careInstructions: "Machine wash cold. Tumble dry low.",
    images: [
      "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=500",
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500",
      "https://images.unsplash.com/photo-1598032895397-b9c644f8d06a?w=500"
    ],
    reviews: []
  },
  {
    name: "Floral Print Maxi Dress",
    brand: "Zara",
    description: "Elegant floral print maxi dress with V-neck and flowing silhouette. Perfect for summer occasions.",
    category: "women",
    price: 2499,
    discount: 45,
    rating: 4.7,
    stock: 60,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["multicolor", "blue", "pink"],
    material: "100% Rayon",
    careInstructions: "Hand wash cold. Do not wring. Dry flat.",
    images: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500"
    ],
    reviews: []
  },
  {
    name: "High-Waisted Skinny Jeans",
    brand: "H&M",
    description: "Trendy high-waisted skinny jeans with stretch fabric. Features a button fly and classic five-pocket design.",
    category: "women",
    price: 1999,
    discount: 30,
    rating: 4.5,
    stock: 90,
    sizes: ["24", "26", "28", "30", "32"],
    colors: ["blue", "black", "white"],
    material: "79% Cotton, 20% Polyester, 1% Elastane",
    careInstructions: "Machine wash cold. Do not bleach.",
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
      "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=500",
      "https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=500"
    ],
    reviews: []
  },
  {
    name: "Silk Blend Saree",
    brand: "FabIndia",
    description: "Traditional silk blend saree with intricate border design. Comes with matching blouse piece.",
    category: "women",
    price: 3999,
    discount: 25,
    rating: 4.8,
    stock: 40,
    sizes: ["Free Size"],
    colors: ["red", "blue", "green", "pink"],
    material: "60% Silk, 40% Cotton",
    careInstructions: "Dry clean only.",
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500",
      "https://images.unsplash.com/photo-1583391733956-6c78276477e5?w=500",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=500"
    ],
    reviews: []
  },
  {
    name: "Casual Crop Top",
    brand: "Forever 21",
    description: "Trendy crop top with round neck and short sleeves. Perfect for pairing with high-waisted bottoms.",
    category: "women",
    price: 799,
    discount: 40,
    rating: 4.1,
    stock: 120,
    sizes: ["XS", "S", "M", "L"],
    colors: ["white", "black", "pink", "yellow"],
    material: "95% Cotton, 5% Elastane",
    careInstructions: "Machine wash cold. Tumble dry low.",
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500",
      "https://images.unsplash.com/photo-1624206112918-f140f087f9b5?w=500"
    ],
    reviews: []
  },
  {
    name: "Formal Blazer for Women",
    brand: "Mango",
    description: "Sophisticated blazer with notched lapels and single-button closure. Perfect for office wear.",
    category: "women",
    price: 3499,
    discount: 35,
    rating: 4.6,
    stock: 45,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["black", "navy", "beige"],
    material: "65% Polyester, 35% Viscose",
    careInstructions: "Dry clean only.",
    images: [
      "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=500",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=500",
      "https://images.unsplash.com/photo-1608234807909-1c3e9dbb0a8f?w=500"
    ],
    reviews: []
  },
  {
    name: "Kids Graphic T-Shirt",
    brand: "Gap Kids",
    description: "Fun graphic print t-shirt for kids. Soft cotton fabric with crew neck and short sleeves.",
    category: "kids",
    price: 699,
    discount: 30,
    rating: 4.4,
    stock: 100,
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["blue", "red", "yellow", "green"],
    material: "100% Cotton",
    careInstructions: "Machine wash cold. Tumble dry low.",
    images: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500",
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=500",
      "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=500"
    ],
    reviews: []
  },
  {
    name: "Kids Denim Shorts",
    brand: "Mothercare",
    description: "Comfortable denim shorts with adjustable waist. Perfect for summer playtime.",
    category: "kids",
    price: 899,
    discount: 25,
    rating: 4.3,
    stock: 80,
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    colors: ["blue", "black"],
    material: "100% Cotton Denim",
    careInstructions: "Machine wash cold. Do not bleach.",
    images: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500",
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=500",
      "https://images.unsplash.com/photo-1560114928-40f1f1eb26a0?w=500"
    ],
    reviews: []
  },
  {
    name: "Kids Party Dress",
    brand: "Peppermint",
    description: "Beautiful party dress with floral embroidery and tulle skirt. Perfect for special occasions.",
    category: "kids",
    price: 1499,
    discount: 40,
    rating: 4.7,
    stock: 50,
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["pink", "blue", "white"],
    material: "Polyester with Tulle",
    careInstructions: "Hand wash cold. Do not wring.",
    images: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=500",
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500",
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=500"
    ],
    reviews: []
  },
  {
    name: "Leather Wallet",
    brand: "Fossil",
    description: "Genuine leather bifold wallet with multiple card slots and bill compartment.",
    category: "accessories",
    price: 1299,
    discount: 20,
    rating: 4.5,
    stock: 70,
    sizes: ["One Size"],
    colors: ["brown", "black", "tan"],
    material: "100% Genuine Leather",
    careInstructions: "Wipe with dry cloth. Avoid water.",
    images: [
      "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500",
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=500",
      "https://images.unsplash.com/photo-1608686207856-001b95cf60ca?w=500"
    ],
    reviews: []
  },
  {
    name: "Designer Sunglasses",
    brand: "Ray-Ban",
    description: "Classic aviator sunglasses with UV protection. Includes protective case and cleaning cloth.",
    category: "accessories",
    price: 4999,
    discount: 15,
    rating: 4.8,
    stock: 40,
    sizes: ["One Size"],
    colors: ["black", "gold", "silver"],
    material: "Metal Frame with Glass Lenses",
    careInstructions: "Clean with microfiber cloth. Store in case.",
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?w=500"
    ],
    reviews: []
  },
  {
    name: "Leather Handbag",
    brand: "Michael Kors",
    description: "Elegant leather handbag with multiple compartments and adjustable strap.",
    category: "accessories",
    price: 6999,
    discount: 30,
    rating: 4.7,
    stock: 35,
    sizes: ["One Size"],
    colors: ["black", "brown", "beige"],
    material: "100% Genuine Leather",
    careInstructions: "Wipe with damp cloth. Avoid prolonged sun exposure.",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500"
    ],
    reviews: []
  },
  {
    name: "Sports Running Shoes",
    brand: "Nike",
    description: "Lightweight running shoes with cushioned sole and breathable mesh upper. Perfect for daily runs.",
    category: "footwear",
    price: 3999,
    discount: 25,
    rating: 4.6,
    stock: 60,
    sizes: ["6", "7", "8", "9", "10", "11"],
    colors: ["black", "white", "blue"],
    material: "Mesh and Synthetic",
    careInstructions: "Wipe with damp cloth. Air dry.",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500"
    ],
    reviews: []
  },
  {
    name: "Formal Leather Shoes",
    brand: "Clarks",
    description: "Classic oxford leather shoes with cushioned insole. Perfect for formal occasions.",
    category: "footwear",
    price: 4499,
    discount: 20,
    rating: 4.5,
    stock: 50,
    sizes: ["6", "7", "8", "9", "10", "11"],
    colors: ["black", "brown"],
    material: "100% Genuine Leather",
    careInstructions: "Polish regularly. Store in shoe bags.",
    images: [
      "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=500",
      "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=500",
      "https://images.unsplash.com/photo-1582897085656-c636d006a246?w=500"
    ],
    reviews: []
  },
  {
    name: "Women's Heeled Sandals",
    brand: "Steve Madden",
    description: "Elegant heeled sandals with ankle strap. Perfect for parties and formal events.",
    category: "footwear",
    price: 2999,
    discount: 35,
    rating: 4.4,
    stock: 45,
    sizes: ["5", "6", "7", "8", "9"],
    colors: ["black", "nude", "silver"],
    material: "Synthetic Upper with Cushioned Footbed",
    careInstructions: "Wipe with soft cloth. Avoid water.",
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500",
      "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?w=500",
      "https://images.unsplash.com/photo-1596702062351-8c2c14d1fdd0?w=500"
    ],
    reviews: []
  },
  {
    name: "Casual Sneakers",
    brand: "Puma",
    description: "Comfortable casual sneakers with rubber sole. Perfect for everyday wear.",
    category: "footwear",
    price: 2499,
    discount: 30,
    rating: 4.3,
    stock: 80,
    sizes: ["6", "7", "8", "9", "10", "11"],
    colors: ["white", "black", "grey"],
    material: "Canvas and Rubber",
    careInstructions: "Machine washable. Air dry.",
    images: [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500",
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500",
      "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500"
    ],
    reviews: []
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@efashion.com',
      password: 'admin123',
      role: 'admin'
    });
    console.log('Admin user created');

    // Create sample customer
    const customer = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'customer'
    });
    console.log('Sample customer created');

    // Insert products
    const createdProducts = await Product.insertMany(products);
    console.log(`${createdProducts.length} products created`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\nAdmin Credentials:');
    console.log('Email: admin@efashion.com');
    console.log('Password: admin123');
    console.log('\nCustomer Credentials:');
    console.log('Email: john@example.com');
    console.log('Password: password123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

// Made with Bob
