import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

const sampleProducts = [
  {
    name: "Wireless Bluetooth Headphones",
    description: "Over-ear headphones with active noise cancellation and 30-hour battery life.",
    price: 59.99,
    category: "electronics",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    stock: 25,
    rating: 4.3,
  },
  {
    name: "Smartwatch Series 5",
    description: "Fitness tracking, heart rate monitor, and 7-day battery life.",
    price: 129.99,
    category: "electronics",
    imageUrl: "",
    stock: 15,
    rating: 4.5,
  },
  {
    name: "Men's Cotton T-Shirt",
    description: "Breathable, soft cotton crew-neck tee, available in multiple colors.",
    price: 14.99,
    category: "clothing",
    imageUrl: "",
    stock: 100,
    rating: 4.1,
  },
  {
    name: "Women's Denim Jacket",
    description: "Classic fit denim jacket with button closure.",
    price: 44.99,
    category: "clothing",
    imageUrl: "",
    stock: 40,
    rating: 4.4,
  },
  {
    name: "Non-Stick Frying Pan",
    description: "10-inch non-stick frying pan, dishwasher safe.",
    price: 24.99,
    category: "home",
    imageUrl: "",
    stock: 30,
    rating: 4.2,
  },
  {
    name: "Memory Foam Pillow",
    description: "Ergonomic memory foam pillow for neck and back support.",
    price: 19.99,
    category: "home",
    imageUrl: "",
    stock: 50,
    rating: 4.0,
  },
  {
    name: "Atomic Habits",
    description: "Bestselling book on building good habits and breaking bad ones.",
    price: 12.99,
    category: "books",
    imageUrl: "",
    stock: 60,
    rating: 4.8,
  },
  {
    name: "The Pragmatic Programmer",
    description: "Classic software engineering book for developers.",
    price: 34.99,
    category: "books",
    imageUrl: "",
    stock: 20,
    rating: 4.7,
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for seeding...");

    await Product.deleteMany({});
    console.log("Existing products cleared.");

    await Product.insertMany(sampleProducts);
    console.log(`${sampleProducts.length} sample products inserted.`);

    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
};

seedDB();
