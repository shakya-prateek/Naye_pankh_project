import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./config/db.js";
import { seedAdmin } from "./utils/seedAdmin.js";

const port = process.env.PORT || 5001;

async function startServer() {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 16) {
    throw new Error("JWT_SECRET must contain at least 16 characters.");
  }

  await connectDatabase();
  await seedAdmin();
  app.listen(port, () => {
    console.log(`API running on http://localhost:${port}`);
  });
}

startServer().catch((error) => {
  console.error(`Server failed to start: ${error.message}`);
  process.exit(1);
});
