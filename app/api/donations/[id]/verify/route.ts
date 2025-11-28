import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getAdminFromRequest } from '@/lib/auth';
import { ObjectId } from 'mongodb';

// Mark as dynamic to prevent static analysis during build
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// POST - Admin: Verify donation
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const admin = await getAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const { status } = await req.json(); // 'verified' or 'rejected'
    
    if (!['verified', 'rejected'].includes(status)) {
      return NextResponse.json(
        { error: 'Invalid status. Must be "verified" or "rejected"' },
        { status: 400 }
      );
    }
    
    const db = await getDb();
    
    // Get donation
    const donation = await db.collection('donations').findOne({ _id: new ObjectId(id) });
    if (!donation) {
      return NextResponse.json({ error: 'Donation not found' }, { status: 404 });
    }
    
    // If rejecting, we need to reverse the item update
    if (status === 'rejected') {
      const item = await db.collection('items').findOne({ _id: donation.itemId });
      if (item) {
        const newCollectedAmount = Math.max(0, item.collectedAmount - donation.amount);
        const newRemaining = item.totalAmount - newCollectedAmount;
        
        // Remove donor from list
        const updatedDonors = (item.donors || []).filter(
          (d: any) => d.donorId.toString() !== donation._id.toString()
        );
        
        await db.collection('items').updateOne(
          { _id: donation.itemId },
          {
            $set: {
              collectedAmount: newCollectedAmount,
              status: newRemaining > 0 ? 'available' : 'funded',
              donors: updatedDonors,
              updatedAt: new Date(),
            },
          }
        );
      }
    }
    
    // Update donation status
    await db.collection('donations').updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          status,
          updatedAt: new Date(),
        },
      }
    );
    
    return NextResponse.json({ success: true, message: `Donation ${status} successfully` });
  } catch (error) {
    console.error('Error verifying donation:', error);
    return NextResponse.json(
      { error: 'Failed to verify donation' },
      { status: 500 }
    );
  }
}

