import "dotenv/config";
import mongoose from "mongoose";
import { connectDatabase } from "../src/config/db.js";
import Admin from "../src/models/Admin.js";

async function setAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password || password.length < 8) {
    throw new Error(
      "Set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 8 characters in .env."
    );
  }

  await connectDatabase();
  let admin = await Admin.findOne({ email }).select("+password");

  if (admin) {
    admin.password = password;
    await admin.save();
    console.log(`Password updated for ${email}`);
  } else {
    await Admin.create({ email, password });
    console.log(`Admin account created for ${email}`);
  }

  await mongoose.disconnect();
}

setAdmin().catch(async (error) => {
  console.error(error.message);
  await mongoose.disconnect();
  process.exit(1);
});
