import { ObjectId } from 'mongodb';

export interface Item {
  _id?: ObjectId;
  name: string;
  description: string;
  totalAmount: number;
  collectedAmount: number;
  status: 'available' | 'funded';
  allowMultipleDonors: boolean;
  donors: Array<{
    donorId: ObjectId;
    amount: number;
    name: string;
    isAnonymous: boolean;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

export interface Donation {
  _id?: ObjectId;
  itemId: ObjectId;
  donorName: string;
  donorEmail: string;
  amount: number;
  isAnonymous: boolean;
  transactionRef: string;
  status: 'pending' | 'verified' | 'rejected';
  certificateGenerated: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Admin {
  _id?: ObjectId;
  email: string;
  password: string;
  createdAt: Date;
}

export interface CertificateTemplate {
  _id?: ObjectId;
  title: string;
  bodyText: string;
  footerText: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

