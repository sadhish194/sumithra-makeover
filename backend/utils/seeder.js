require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");
const Service = require("../models/Service");
const Offer = require("../models/Offer");
const Gallery = require("../models/Gallery");

const seedData = async () => {
  await connectDB();

  console.log("🌱 Seeding database...");

  // Clean existing data
  await User.deleteMany({});
  await Service.deleteMany({});
  await Offer.deleteMany({});
  await Gallery.deleteMany({});

  // Seed Admin
  await User.create({
    name: process.env.ADMIN_NAME || "Sumithra Admin",
    email: process.env.ADMIN_EMAIL || "admin@sumithramakeover.com",
    password: process.env.ADMIN_PASSWORD || "Admin@123",
    role: "admin",
  });
  console.log("✅ Admin user created");

  // Seed Services
  await Service.insertMany([
    {
      title: "Bridal Makeup",
      description: "Our signature service. Long-lasting, high-definition makeup tailored for the modern bride.",
      category: "makeup",
      price: 12000,
      duration: "3 hours",
    },
    {
      title: "Engagement Makeup",
      description: "Radiant and fresh looks perfect for your pre-wedding celebrations and photography.",
      category: "makeup",
      price: 6000,
      duration: "2 hours",
    },
    {
      title: "Party Makeup",
      description: "Elegant evening transformations for wedding guests and special social events.",
      category: "makeup",
      price: 3500,
      duration: "1.5 hours",
    },
    {
      title: "Hair Styling",
      description: "Exquisite bridal buns, braids, and extensions customized to your outfit and face shape.",
      category: "hair",
      price: 4000,
      duration: "1.5 hours",
    },
    {
      title: "Facials & Skin",
      description: "Pre-bridal skin preparation and glow-enhancing treatments for a flawless base.",
      category: "skin",
      price: 2500,
      duration: "1 hour",
    },
    {
      title: "Threading & Waxing",
      description: "Essential grooming services performed with precision and skin-safe techniques.",
      category: "grooming",
      price: 800,
      duration: "30 minutes",
    },
    {
      title: "Mehendi Designs",
      description: "Traditional and contemporary henna art for hands and feet by skilled artists.",
      category: "mehendi",
      price: 3000,
      duration: "2 hours",
    },
    {
      title: "Saree Draping",
      description: "Perfect pleating and pinning for all types of silks and designer drapes.",
      category: "saree",
      price: 1500,
      duration: "45 minutes",
    },
  ]);
  console.log("✅ Services seeded");

  // Seed Offers
  await Offer.insertMany([
    {
      title: "Complete Bridal Package",
      description: "All-inclusive bridal makeup, hair styling, mehendi, and saree draping.",
      services: ["Bridal Makeup", "Hair Styling", "Mehendi Designs", "Saree Draping"],
      originalPrice: 22000,
      discountedPrice: 16000,
      discountPercent: 27,
      badge: "Best Value",
      validTo: new Date("2025-12-31"),
    },
    {
      title: "Engagement Special",
      description: "Engagement makeup with hair and facials included.",
      services: ["Engagement Makeup", "Hair Styling", "Facials & Skin"],
      originalPrice: 13000,
      discountedPrice: 9500,
      discountPercent: 27,
      badge: "Popular",
      validTo: new Date("2025-12-31"),
    },
    {
      title: "Pre-Bridal Glow Package",
      description: "3-session facial and skin preparation package for brides.",
      services: ["Facials & Skin", "Threading & Waxing"],
      originalPrice: 10000,
      discountedPrice: 7500,
      discountPercent: 25,
      badge: "New",
      validTo: new Date("2025-12-31"),
    },
  ]);
  console.log("✅ Offers seeded");

  // Seed Gallery items
  // Seed Gallery items
await Gallery.insertMany([
  { imageUrl: "/gallery1.jpg", title: "South Indian Bridal", category: "bridal", isFeatured: true, tags: ["bridal", "south-indian"] },
  { imageUrl: "/gallery2.jpg", title: "Reception Look", category: "party", isFeatured: true, tags: ["party", "reception"] },
  { imageUrl: "/gallery3.jpg", title: "Engagement Glow", category: "engagement", isFeatured: false, tags: ["engagement"] },
  { imageUrl: "/gallery4.jpg", title: "Mehendi Patterns", category: "mehendi", isFeatured: false, tags: ["mehendi", "henna"] },
  { imageUrl: "/gallery5.jpg", title: "Bridal Hair", category: "hair", isFeatured: true, tags: ["hair", "bridal"] },
  { imageUrl: "/gallery6.jpg", title: "Skin Glow", category: "skin", isFeatured: false, tags: ["skin", "glow"] },
  { imageUrl: "/gallery7.jpg", title: "Bridal Look", category: "bridal", isFeatured: false, tags: ["bridal"] },
  { imageUrl: "/gallery8.jpg", title: "Party Look", category: "party", isFeatured: false, tags: ["party"] },
  { imageUrl: "/gallery9.jpg", title: "Modern Look", category: "party", isFeatured: false, tags: ["party", "modern"] },
  { imageUrl: "/gallery10.jpg", title: "Classic Bridal", category: "bridal", isFeatured: false, tags: ["bridal"] },
  { imageUrl: "/gallery11.jpg", title: "Traditional Bridal", category: "bridal", isFeatured: true, tags: ["bridal", "traditional"] },
  { imageUrl: "/gallery12.jpg", title: "Silk Saree Look", category: "bridal", isFeatured: false, tags: ["bridal", "saree"] },
]);
  console.log("✅ Gallery seeded");

  console.log("\n🎉 Database seeded successfully!");
  console.log(`📧 Admin Email: ${process.env.ADMIN_EMAIL || "admin@sumithramakeover.com"}`);
  console.log(`🔑 Admin Password: ${process.env.ADMIN_PASSWORD || "Admin@123"}`);

  await mongoose.disconnect();
  process.exit(0);
};

seedData().catch((err) => {
  console.error("❌ Seeding failed:", err.message);
  process.exit(1);
});
