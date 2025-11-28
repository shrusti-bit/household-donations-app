'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

interface Item {
  _id: string;
  name: string;
  description: string;
  totalAmount: number;
  collectedAmount: number;
  remainingAmount: number;
  status: 'available' | 'funded';
  allowMultipleDonors: boolean;
}

const donationSchema = z.object({
  donorName: z.string().min(2, 'Name must be at least 2 characters'),
  donorEmail: z.string().email('Invalid email address'),
  amount: z.number().min(1, 'Amount must be at least ₹1'),
  isAnonymous: z.boolean(),
  transactionRef: z.string().min(5, 'Transaction reference is required'),
  paymentConfirmed: z.boolean().refine((val) => val === true, {
    message: 'Please confirm payment',
  }),
});

type DonationFormData = z.infer<typeof donationSchema>;

interface DonationFormProps {
  item: Item;
  onClose: () => void;
  onSuccess: () => void;
}

export default function DonationForm({ item, onClose, onSuccess }: DonationFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<DonationFormData>({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      isAnonymous: false, // false = show name, true = anonymous
      paymentConfirmed: false,
    },
  });

  const amount = watch('amount');
  const maxAmount = item.remainingAmount;

  const onSubmit = async (data: DonationFormData) => {
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itemId: item._id,
          ...data,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit donation');
      }

      setSuccess(true);
      
      // Generate certificate after a short delay
      setTimeout(() => {
        window.open(`/api/certificate/${result.donation._id}`, '_blank');
      }, 1000);

      setTimeout(() => {
        onSuccess();
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
        <div className="christmas-card p-8 max-w-md w-full text-center relative">
          <div className="text-7xl mb-4">🎉</div>
          <h3 className="text-3xl font-bold text-red-600 mb-2 title-christmas">Thank You, Santa! 🎅</h3>
          <p className="text-gray-700 mb-4 text-lg">
            Your donation has been submitted successfully! It will be verified by our admin.
          </p>
          <p className="text-sm text-gray-600 flex items-center justify-center gap-2">
            <span>📜</span> Your certificate is being downloaded...
          </p>
          <div className="mt-4 text-4xl">🎄✨🎁</div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="christmas-card p-6 max-w-2xl w-full my-8 relative">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-red-600 flex items-center gap-2">
            <span>🎁</span> Donate to {item.name}
          </h2>
          <button
            onClick={onClose}
            className="text-red-400 hover:text-red-600 text-3xl font-bold transition"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {error && (
            <div className="bg-red-50 border-2 border-red-300 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
              <span>⚠️</span> {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your Name *
            </label>
            <input
              type="text"
              {...register('donorName')}
              className="w-full px-4 py-2 border-2 border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
            />
            {errors.donorName && (
              <p className="text-red-600 text-sm mt-1">{errors.donorName.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              {...register('donorEmail')}
              className="w-full px-4 py-2 border-2 border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
            />
            {errors.donorEmail && (
              <p className="text-red-600 text-sm mt-1">{errors.donorEmail.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Donation Amount (₹) *
            </label>
            <input
              type="number"
              step="0.01"
              min="1"
              max={maxAmount}
              {...register('amount', { valueAsNumber: true })}
              className="w-full px-4 py-2 border-2 border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
              placeholder={`Max: ₹${maxAmount.toFixed(2)}`}
            />
            {errors.amount && (
              <p className="text-red-600 text-sm mt-1">{errors.amount.message}</p>
            )}
            {amount && amount > maxAmount && (
              <p className="text-red-600 text-sm mt-1">
                Amount cannot exceed remaining amount of ₹{maxAmount.toFixed(2)}
              </p>
            )}
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              {...register('isAnonymous')}
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <label className="ml-2 block text-sm text-gray-700">
              Stay Anonymous (uncheck to show your name publicly)
            </label>
          </div>

          <div className="border-t-2 border-red-200 pt-4">
            <h3 className="font-bold text-red-600 mb-3 flex items-center gap-2">
              <span>💳</span> Payment Instructions
            </h3>
            
            <div className="bg-gradient-to-br from-red-50 to-blue-50 p-4 rounded-lg mb-4 border-2 border-red-200">
              <p className="text-sm text-gray-700 mb-3 flex items-center gap-2">
                <span>1️⃣</span> Scan the UPI QR code below or use the UPI ID to make payment
              </p>
              <div className="bg-white p-4 rounded-lg border-2 border-dashed border-red-300 flex items-center justify-center mb-3 shadow-inner">
                <div className="text-center">
                  <div className="w-48 h-48 bg-gradient-to-br from-red-100 to-blue-100 rounded-lg mx-auto mb-2 flex items-center justify-center border-2 border-red-200">
                    <div className="text-center">
                      <div className="text-4xl mb-2">📱</div>
                      <span className="text-gray-600 text-sm font-medium">UPI QR Code</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600">
                    (Place your UPI QR code image here)
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-700 mb-2 flex items-center gap-2">
                <span>2️⃣</span> After payment, enter your transaction reference number below
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Transaction Reference Number (UPI Ref ID) *
              </label>
              <input
                type="text"
                {...register('transactionRef')}
                className="w-full px-4 py-2 border-2 border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
                placeholder="Enter UPI transaction reference"
              />
              {errors.transactionRef && (
                <p className="text-red-600 text-sm mt-1">{errors.transactionRef.message}</p>
              )}
            </div>

            <div className="mt-4 flex items-start">
              <input
                type="checkbox"
                {...register('paymentConfirmed')}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded mt-1"
              />
              <label className="ml-2 block text-sm text-gray-700">
                I confirm I have paid using the UPI QR code and entered the correct transaction reference number *
              </label>
            </div>
            {errors.paymentConfirmed && (
              <p className="text-red-600 text-sm mt-1">{errors.paymentConfirmed.message}</p>
            )}
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg text-gray-700 font-bold hover:bg-gray-100 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 btn-christmas px-4 py-3 rounded-lg font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? '⏳ Submitting...' : '🎁 Submit Donation'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

