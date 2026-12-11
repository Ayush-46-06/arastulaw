import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { connectDatabase } from '../config/db.js';
import { User } from '../models/User.js';

async function seedAdmin() {
  const name = process.env.ADMIN_NAME || 'Arastu Law Admin';
  const email = (process.env.ADMIN_EMAIL || 'admin@arastulaw.com').toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD || 'ChangeMe123!';

  await connectDatabase();

  const existing = await User.findOne({ email });
  const passwordHash = await bcrypt.hash(password, 12);

  if (existing) {
    existing.name = name;
    existing.passwordHash = passwordHash;
    await existing.save();
    console.log(`Updated existing admin user: ${email}`);
  } else {
    await User.create({ name, email, passwordHash, role: 'admin' });
    console.log(`Created admin user: ${email}`);
  }

  process.exit(0);
}

seedAdmin().catch((err) => {
  console.error('Failed to seed admin user:', err.message);
  process.exit(1);
});
