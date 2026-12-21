import jwt from 'jsonwebtoken';
import { getPool, sql } from '../config/db.js';

export async function protectAdmin(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Not authorized, missing token' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'dream_fitness_super_secret_jwt_key_2026'
    );

    const pool = getPool();
    const result = await pool
      .request()
      .input('id', sql.Int, Number(decoded.id))
      .query('SELECT id, name, email, role FROM dbo.Admins WHERE id = @id');

    const admin = result.recordset[0];
    if (!admin || admin.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin privileges required.' });
    }

    req.admin = admin;
    next();
  } catch {
    return res.status(401).json({ message: 'Not authorized, invalid or expired token' });
  }
}
