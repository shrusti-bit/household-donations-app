import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getAdminFromRequest } from '@/lib/auth';
import { ObjectId } from 'mongodb';

// Mark as dynamic to prevent static analysis during build
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// GET - Public: Get all items
export async function GET(req: NextRequest) {
  try {
    const db = await getDb();
    const items = await db.collection('items').find({}).sort({ createdAt: -1 }).toArray();
    
    // Calculate remaining amounts and format response
    const formattedItems = items.map((item: any) => {
      const remaining = item.totalAmount - item.collectedAmount;
      const isFunded = remaining <= 0;
      
      return {
        _id: item._id.toString(),
        name: item.name,
        description: item.description,
        totalAmount: item.totalAmount,
        collectedAmount: item.collectedAmount,
        remainingAmount: Math.max(0, remaining),
        status: isFunded ? 'funded' : 'available',
        allowMultipleDonors: item.allowMultipleDonors,
        donors: item.donors || [],
        createdAt: item.createdAt,
      };
    });
    
    return NextResponse.json(formattedItems);
  } catch (error) {
    console.error('Error fetching items:', error);
    return NextResponse.json(
      { error: 'Failed to fetch items' },
      { status: 500 }
    );
  }
}

// POST - Admin: Create new item
export async function POST(req: NextRequest) {
  try {
    const admin = await getAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const { name, description, totalAmount, allowMultipleDonors } = await req.json();
    
    if (!name || !description || !totalAmount) {
      return NextResponse.json(
        { error: 'Name, description, and total amount are required' },
        { status: 400 }
      );
    }
    
    const db = await getDb();
    const item = {
      name,
      description,
      totalAmount: parseFloat(totalAmount),
      collectedAmount: 0,
      status: 'available',
      allowMultipleDonors: allowMultipleDonors ?? true,
      donors: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    const result = await db.collection('items').insertOne(item);
    
    return NextResponse.json({
      success: true,
      item: { ...item, _id: result.insertedId.toString() },
    });
  } catch (error) {
    console.error('Error creating item:', error);
    return NextResponse.json(
      { error: 'Failed to create item' },
      { status: 500 }
    );
  }
}
