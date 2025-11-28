import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getAdminFromRequest } from '@/lib/auth';
import { ObjectId } from 'mongodb';

// Mark as dynamic to prevent static analysis during build
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// GET - Public: Get single item
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = await getDb();
    const item = await db.collection('items').findOne({ _id: new ObjectId(id) });
    
    if (!item) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }
    
    const remaining = item.totalAmount - item.collectedAmount;
    const isFunded = remaining <= 0;
    
    return NextResponse.json({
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
    });
  } catch (error) {
    console.error('Error fetching item:', error);
    return NextResponse.json(
      { error: 'Failed to fetch item' },
      { status: 500 }
    );
  }
}

// PUT - Admin: Update item
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const admin = await getAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const { name, description, totalAmount, allowMultipleDonors } = await req.json();
    
    const db = await getDb();
    const updateData: any = {
      updatedAt: new Date(),
    };
    
    if (name) updateData.name = name;
    if (description) updateData.description = description;
    if (totalAmount !== undefined) updateData.totalAmount = parseFloat(totalAmount);
    if (allowMultipleDonors !== undefined) updateData.allowMultipleDonors = allowMultipleDonors;
    
    const result = await db.collection('items').updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );
    
    if (result.matchedCount === 0) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating item:', error);
    return NextResponse.json(
      { error: 'Failed to update item' },
      { status: 500 }
    );
  }
}

// DELETE - Admin: Delete item
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const admin = await getAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const db = await getDb();
    const result = await db.collection('items').deleteOne({ _id: new ObjectId(id) });
    
    if (result.deletedCount === 0) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }
    
    // Also delete associated donations
    await db.collection('donations').deleteMany({ itemId: new ObjectId(id) });
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting item:', error);
    return NextResponse.json(
      { error: 'Failed to delete item' },
      { status: 500 }
    );
  }
}
