import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { products } from "./schema";
import dotenv from "dotenv";

dotenv.config();

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);

const nikeProducts = [
  {
    name: "Nike Air Max 90",
    description:
      "The Nike Air Max 90 stays true to its OG running roots with the iconic Waffle sole, stitched overlays and classic TPU accents.",
    price: "130.00",
    image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/wzitsrb4oucx4whpjbeu/AIR+MAX+90.png",
    category: "Shoes",
    stock: 25,
  },
  {
    name: "Nike Air Force 1 '07",
    description:
      "The radiance lives on in the Nike Air Force 1 '07, the basketball original that puts a fresh spin on what you know best.",
    price: "115.00",
    image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/350e7f3a-979a-402b-9396-a7e4ee60e6b0/W+AIR+FORCE+1+%2707.png",
    category: "Shoes",
    stock: 40,
  },
  {
    name: "Nike Dunk Low Retro",
    description:
      "Created for the hardwood but taken to the streets, the Nike Dunk Low Retro returns with crisp overlays and original team colors.",
    price: "115.00",
    image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/b1bcb467-9cad-4f67-a924-15bf498209ce/NIKE+DUNK+LOW+RETRO.png",
    category: "Shoes",
    stock: 30,
  },
  {
    name: "Nike Sportswear Tech Fleece Joggers",
    description:
      "Slim-fitting and tapered, these joggers are made with lightweight Nike Tech Fleece fabric for a sleek look with warmth.",
    price: "110.00",
    image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/e3505a0f-0f8f-4e01-b346-5b1c1e69e6e7/M+NK+TCH+FLC+JGGR.png",
    category: "Apparel",
    stock: 50,
  },
  {
    name: "Nike Club Fleece Hoodie",
    description:
      "The Nike Club Fleece Hoodie combines classic style with the soft comfort of fleece for an everyday staple.",
    price: "70.00",
    image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/5e4b0544-e970-4427-8a2b-b04099259e6c/M+NK+CLUB+BB+PO+HOODIE.png",
    category: "Apparel",
    stock: 60,
  },
  {
    name: "Nike Brasilia 9.5 Backpack",
    description:
      "The Nike Brasilia Backpack is built to handle all your gear with durable materials and plenty of pockets.",
    price: "45.00",
    image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/b4c5bb9a-2484-4940-b4fb-5b0b5e8025c0/BRSLA+M+BKPK+-+9.5+%2824L%29.png",
    category: "Accessories",
    stock: 35,
  },
];

async function seed() {
  console.log("🌱 Seeding database...");

  await db.delete(products);
  console.log("  Cleared existing products");

  await db.insert(products).values(nikeProducts);
  console.log(`  Inserted ${nikeProducts.length} Nike products`);

  console.log("✅ Seeding complete!");
}

seed().catch((err) => {
  console.error("❌ Seeding failed:", err);
  process.exit(1);
});
