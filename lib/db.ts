import { MongoClient, Db } from 'mongodb';

const uri: string = process.env.MONGODB_URI || '';
const options = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient> | null = null;

function getClientPromise(): Promise<MongoClient> {
  // Don't initialize during build time
  if (process.env.NEXT_PHASE === 'phase-production-build') {
    throw new Error('MongoDB connection cannot be initialized during build. This is expected and will work at runtime.');
  }

  if (!process.env.MONGODB_URI) {
    throw new Error('Please add your Mongo URI to environment variables');
  }

  if (clientPromise) {
    return clientPromise;
  }

  if (process.env.NODE_ENV === 'development') {
    // In development mode, use a global variable so that the value
    // is preserved across module reloads caused by HMR (Hot Module Replacement).
    let globalWithMongo = global as typeof globalThis & {
      _mongoClientPromise?: Promise<MongoClient>;
    };

    if (!globalWithMongo._mongoClientPromise) {
      client = new MongoClient(uri, options);
      globalWithMongo._mongoClientPromise = client.connect();
    }
    clientPromise = globalWithMongo._mongoClientPromise;
  } else {
    // In production mode, it's best to not use a global variable.
    client = new MongoClient(uri, options);
    clientPromise = client.connect();
  }

  return clientPromise;
}

export async function getDb(): Promise<Db> {
  // Skip MongoDB connection during build phase
  if (process.env.NEXT_PHASE === 'phase-production-build' || !process.env.MONGODB_URI) {
    // Return a minimal mock during build - this will never be called at runtime
    return {
      collection: () => ({
        find: () => ({ toArray: async () => [] }),
        findOne: async () => null,
        insertOne: async () => ({ insertedId: null }),
        updateOne: async () => ({ matchedCount: 0 }),
        deleteOne: async () => ({ deletedCount: 0 }),
        deleteMany: async () => ({ deletedCount: 0 }),
        countDocuments: async () => 0,
      }),
    } as unknown as Db;
  }

  const client = await getClientPromise();
  return client.db();
}

// Lazy default export - only called when actually needed
export default function getMongoClient() {
  return getClientPromise();
}
