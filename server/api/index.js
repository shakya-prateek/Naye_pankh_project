import "dotenv/config";
import app from "../src/app.js";
import { connectDatabase } from "../src/config/db.js";
import { seedAdmin } from "../src/utils/seedAdmin.js";

let isConnected = false;

export default async function handler(req, res) {
  if (!isConnected) {
    try {
      if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 16) {
        throw new Error("JWT_SECRET must contain at least 16 characters.");
      }
      await connectDatabase();
      await seedAdmin();
      isConnected = true;
    } catch (error) {
      console.error("Database connection/seeding failed:", error);
      return res.status(500).json({ error: "Database connection failed: " + error.message });
    }
  }

  // Forward request to the Express app
  return app(req, res);
}
