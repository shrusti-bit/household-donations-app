import { MongoClient } from 'mongodb';
import bcrypt from 'bcryptjs';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/household-donations';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@example.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

async function seed() {
  const client = new MongoClient(MONGODB_URI);

  try {
    await client.connect();
    console.log('✅ Connected to MongoDB');

    const db = client.db();
    
    // Clear existing collections
    await db.collection('items').deleteMany({});
    await db.collection('donations').deleteMany({});
    console.log('✅ Cleared existing data');

    // Create admin if doesn't exist
    const adminCollection = db.collection('admins');
    const existingAdmin = await adminCollection.findOne({ email: ADMIN_EMAIL });
    
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);
      await adminCollection.insertOne({
        email: ADMIN_EMAIL,
        password: hashedPassword,
        createdAt: new Date(),
      });
      console.log(`✅ Created admin: ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`);
    } else {
      console.log(`✅ Admin already exists: ${ADMIN_EMAIL}`);
    }

    // Seed items
    const items = [
      {
        name: 'Dining Table Set',
        description: 'A beautiful 6-seater dining table with matching chairs for the dining area.',
        totalAmount: 25000,
        collectedAmount: 0,
        status: 'available',
        allowMultipleDonors: true,
        donors: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Sofa Set',
        description: 'Comfortable 3+2 sofa set for the living room.',
        totalAmount: 45000,
        collectedAmount: 0,
        status: 'available',
        allowMultipleDonors: true,
        donors: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Refrigerator',
        description: 'Double door refrigerator with water dispenser.',
        totalAmount: 35000,
        collectedAmount: 0,
        status: 'available',
        allowMultipleDonors: false,
        donors: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Washing Machine',
        description: 'Fully automatic front-loading washing machine.',
        totalAmount: 28000,
        collectedAmount: 0,
        status: 'available',
        allowMultipleDonors: true,
        donors: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Bedroom Set',
        description: 'Complete bedroom set including bed, mattress, wardrobe, and side tables.',
        totalAmount: 55000,
        collectedAmount: 0,
        status: 'available',
        allowMultipleDonors: true,
        donors: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Kitchen Appliances',
        description: 'Set of essential kitchen appliances: microwave, mixer grinder, and toaster.',
        totalAmount: 15000,
        collectedAmount: 0,
        status: 'available',
        allowMultipleDonors: true,
        donors: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    const itemsResult = await db.collection('items').insertMany(items);
    console.log(`✅ Seeded ${itemsResult.insertedCount} items`);

    console.log('\n🎉 Seeding completed successfully!');
    console.log('\n📝 Sample Items Created:');
    items.forEach((item, index) => {
      console.log(`   ${index + 1}. ${item.name} - ₹${item.totalAmount.toLocaleString()}`);
    });
    console.log(`\n🔐 Admin Login: ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  } finally {
    await client.close();
  }
}

seed();

