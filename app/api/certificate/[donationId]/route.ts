import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { ObjectId } from 'mongodb';
import PDFDocument from 'pdfkit';

// Mark as dynamic to prevent static analysis during build
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ donationId: string }> }
) {
  try {
    const { donationId } = await params;
    const db = await getDb();
    const donation = await db.collection('donations').findOne({ _id: new ObjectId(donationId) });
    
    if (!donation) {
      return NextResponse.json({ error: 'Donation not found' }, { status: 404 });
    }
    
    const item = await db.collection('items').findOne({ _id: donation.itemId });
    if (!item) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }
    
    // Generate PDF
    const chunks: Buffer[] = [];
    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => {});
    
    // Certificate design
    const projectName = process.env.NEXT_PUBLIC_PROJECT_NAME || 'Community House Project';
    const donorName = donation.isAnonymous ? 'A Generous Donor' : donation.donorName;
    
    // Header
    doc.fontSize(24)
       .font('Helvetica-Bold')
       .text('Certificate of Appreciation', { align: 'center' });
    
    doc.moveDown(2);
    
    // Body
    doc.fontSize(14)
       .font('Helvetica')
       .text('This is to certify that', { align: 'center' });
    
    doc.moveDown(1);
    
    doc.fontSize(20)
       .font('Helvetica-Bold')
       .text(donorName, { align: 'center' });
    
    doc.moveDown(1);
    
    doc.fontSize(14)
       .font('Helvetica')
       .text('has generously contributed', { align: 'center' });
    
    doc.moveDown(0.5);
    
    doc.fontSize(18)
       .font('Helvetica-Bold')
       .text(`₹${donation.amount.toFixed(2)}`, { align: 'center' });
    
    doc.moveDown(1);
    
    doc.fontSize(14)
       .font('Helvetica')
       .text(`towards "${item.name}"`, { align: 'center' });
    
    doc.moveDown(1);
    
    doc.fontSize(14)
       .font('Helvetica')
       .text(`for the ${projectName}.`, { align: 'center' });
    
    doc.moveDown(2);
    
    // Date
    const date = new Date(donation.createdAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    
    doc.fontSize(12)
       .font('Helvetica')
       .text(`Date: ${date}`, { align: 'center' });
    
    doc.moveDown(3);
    
    // Footer
    doc.fontSize(10)
       .font('Helvetica-Oblique')
       .text('Thank you for your generous contribution!', { align: 'center' });
    
    doc.end();
    
    // Wait for PDF to finish
    await new Promise((resolve) => {
      doc.on('end', resolve);
    });
    
    const pdfBuffer = Buffer.concat(chunks);
    
    // Mark certificate as generated
    await db.collection('donations').updateOne(
      { _id: donation._id },
      { $set: { certificateGenerated: true } }
    );
    
    return new NextResponse(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="certificate-${donationId}.pdf"`,
      },
    });
  } catch (error) {
    console.error('Error generating certificate:', error);
    return NextResponse.json(
      { error: 'Failed to generate certificate' },
      { status: 500 }
    );
  }
}
