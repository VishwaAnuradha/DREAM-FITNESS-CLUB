import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { getPool, sql } from '../config/db.js';

function signToken(id) {
  return jwt.sign(
    { id, role: 'admin' },
    process.env.JWT_SECRET || 'dream_fitness_super_secret_jwt_key_2026',
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

export async function seedDefaultAdmin() {
  const pool = getPool();
  const email = (process.env.ADMIN_EMAIL || 'admin@dreamfitness.com').toLowerCase();
  const password = process.env.ADMIN_PASSWORD || 'admin123';

  const existing = await pool
    .request()
    .input('email', sql.NVarChar(150), email)
    .query('SELECT id FROM dbo.Admins WHERE email = @email');

  if (existing.recordset.length === 0) {
    const passwordHash = await bcrypt.hash(password, 10);
    await pool
      .request()
      .input('name', sql.NVarChar(100), 'Dream Fitness Admin')
      .input('email', sql.NVarChar(150), email)
      .input('password', sql.NVarChar(255), passwordHash)
      .input('role', sql.NVarChar(20), 'admin')
      .query(
        'INSERT INTO dbo.Admins (name, email, password, role) VALUES (@name, @email, @password, @role)'
      );
    console.log(`Seeded default admin: ${email}`);
  }
}

export async function loginAdmin(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const pool = getPool();
    const result = await pool
      .request()
      .input('email', sql.NVarChar(150), email.trim().toLowerCase())
      .query('SELECT id, name, email, password, role FROM dbo.Admins WHERE email = @email');

    const admin = result.recordset[0];
    if (!admin || !(await bcrypt.compare(password, admin.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = signToken(admin.id);
    return res.json({
      token,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function getAdminProfile(req, res) {
  res.json({
    id: req.admin.id,
    name: req.admin.name,
    email: req.admin.email,
    role: req.admin.role,
  });
}
