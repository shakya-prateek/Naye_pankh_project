import Admin from "../models/Admin.js";

export async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.warn("ADMIN_EMAIL or ADMIN_PASSWORD missing; admin was not seeded.");
    return;
  }
  if (password.length < 8) {
    throw new Error("ADMIN_PASSWORD must contain at least 8 characters.");
  }

  const existing = await Admin.findOne({ email });
  if (!existing) {
    // Credentials stay in the environment; only bcrypt's hash is persisted.
    await Admin.create({ email, password });
    console.log(`Admin account created for ${email}`);
  }
}
