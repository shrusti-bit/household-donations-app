import { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';
import { getDb } from './db';
import bcrypt from 'bcryptjs';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key';

export interface AdminPayload {
  email: string;
  adminId: string;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

export function generateToken(payload: AdminPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): AdminPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as AdminPayload;
  } catch {
    return null;
  }
}

export async function getAdminFromRequest(req: NextRequest): Promise<AdminPayload | null> {
  const token = req.cookies.get('admin_token')?.value;
  if (!token) return null;
  return verifyToken(token);
}

export async function ensureAdminExists() {
  const db = await getDb();
  const adminCollection = db.collection('admins');
  const adminCount = await adminCollection.countDocuments();
  
  if (adminCount === 0) {
    const email = process.env.ADMIN_EMAIL || 'admin@example.com';
    const password = process.env.ADMIN_PASSWORD || 'admin123';
    const hashedPassword = await hashPassword(password);
    
    await adminCollection.insertOne({
      email,
      password: hashedPassword,
      createdAt: new Date(),
    });
    
    console.log(`✅ Default admin created: ${email} / ${password}`);
  }
}

