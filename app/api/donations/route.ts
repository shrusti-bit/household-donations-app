import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getAdminFromRequest } from '@/lib/auth';
import { ObjectId } from 'mongodb';

// Mark as dynamic to prevent static analysis during build
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// GET - Admin: Get all donations
export async function GET(req: NextRequest) {
  try {
    const admin = await getAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const db = await getDb();
    const donations = await db.collection('donations')
      .find({})
      .sort({ createdAt: -1 })
      .toArray();
    
    // Populate item names
    const items = await db.collection('items').find({}).toArray();
    const itemsMap = new Map(items.map((item: any) => [item._id.toString(), item]));
    
    const formattedDonations = donations.map((donation: any) => ({
      _id: donation._id.toString(),
      itemId: donation.itemId.toString(),
      itemName: itemsMap.get(donation.itemId.toString())?.name || 'Unknown',
      donorName: donation.donorName,
      donorEmail: donation.donorEmail,
      amount: donation.amount,
      isAnonymous: donation.isAnonymous,
      transactionRef: donation.transactionRef,
      status: donation.status,
      certificateGenerated: donation.certificateGenerated,
      createdAt: donation.createdAt,
      updatedAt: donation.updatedAt,
    }));
    
    return NextResponse.json(formattedDonations);
  } catch (error) {
    console.error('Error fetching donations:', error);
    return NextResponse.json(
      { error: 'Failed to fetch donations' },
      { status: 500 }
    );
  }
}

// POST - Public: Create new donation
export async function POST(req: NextRequest) {
  try {
    const { itemId, donorName, donorEmail, amount, isAnonymous, transactionRef, paymentConfirmed } = await req.json();
    
    if (!itemId || !donorName || !donorEmail || !amount || !transactionRef) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }
    
    if (!paymentConfirmed) {
      return NextResponse.json(
        { error: 'Please confirm payment' },
        { status: 400 }
      );
    }
    
    const db = await getDb();
    
    // Check if transaction ref already exists
    const existingDonation = await db.collection('donations').findOne({ transactionRef });
    if (existingDonation) {
      return NextResponse.json(
        { error: 'This transaction reference has already been used' },
        { status: 400 }
      );
    }
    
    // Get item
    const item = await db.collection('items').findOne({ _id: new ObjectId(itemId) });
    if (!item) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }
    
    // Check if item is funded
    const remaining = item.totalAmount - item.collectedAmount;
    if (remaining <= 0) {
      return NextResponse.json(
        { error: 'This item is already fully funded' },
        { status: 400 }
      );
    }
    
    // Check if single donor only and already has a donor
    if (!item.allowMultipleDonors && item.donors && item.donors.length > 0) {
      return NextResponse.json(
        { error: 'This item only allows a single donor and is already sponsored' },
        { status: 400 }
      );
    }
    
    // Check if donation amount exceeds remaining
    const donationAmount = parseFloat(amount);
    if (donationAmount > remaining) {
      return NextResponse.json(
        { error: `Donation amount exceeds remaining amount of ₹${remaining.toFixed(2)}` },
        { status: 400 }
      );
    }
    
    // Create donation
    const donation = {
      itemId: new ObjectId(itemId),
      donorName,
      donorEmail,
      amount: donationAmount,
      isAnonymous: isAnonymous ?? false,
      transactionRef,
      status: 'pending',
      certificateGenerated: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    const donationResult = await db.collection('donations').insertOne(donation);
    const donationId = donationResult.insertedId;
    
    // Update item collected amount
    const newCollectedAmount = item.collectedAmount + donationAmount;
    const newRemaining = item.totalAmount - newCollectedAmount;
    const isFunded = newRemaining <= 0;
    
    // Add donor to item's donors list
    const updatedDonors = [
      ...(item.donors || []),
      {
        donorId: donationId,
        amount: donationAmount,
        name: isAnonymous ? 'Anonymous' : donorName,
        isAnonymous: isAnonymous ?? false,
      },
    ];
    
    await db.collection('items').updateOne(
      { _id: new ObjectId(itemId) },
      {
        $set: {
          collectedAmount: newCollectedAmount,
          status: isFunded ? 'funded' : 'available',
          donors: updatedDonors,
          updatedAt: new Date(),
        },
      }
    );
    
    return NextResponse.json({
      success: true,
      donation: {
        ...donation,
        _id: donationId.toString(),
      },
      message: 'Donation submitted successfully. It will be verified by admin.',
    });
  } catch (error) {
    console.error('Error creating donation:', error);
    return NextResponse.json(
      { error: 'Failed to create donation' },
      { status: 500 }
    );
  }
}
