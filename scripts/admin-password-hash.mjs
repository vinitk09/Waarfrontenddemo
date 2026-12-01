// Usage: npm run admin:hash -- "your-admin-password"
// Prints a value for the ADMIN_PASSWORD_HASH environment variable, plus a fresh
// ADMIN_SESSION_SECRET if you need one.
import { randomBytes, scryptSync } from "node:crypto";

const password = process.argv[2];
if (!password || password.length < 12) {
  console.error("Provide a password of at least 12 characters: npm run admin:hash -- \"<password>\"");
  process.exit(1);
}
const salt = randomBytes(16).toString("hex");
console.log(`ADMIN_PASSWORD_HASH=scrypt:${salt}:${scryptSync(password, salt, 64).toString("hex")}`);
console.log(`ADMIN_SESSION_SECRET=${randomBytes(32).toString("hex")}`);
