'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import DonationForm from '@/components/DonationForm';

interface Item {
  _id: string;
  name: string;
  description: string;
  totalAmount: number;
  collectedAmount: number;
  remainingAmount: number;
  status: 'available' | 'funded';
  allowMultipleDonors: boolean;
  donors: Array<{
    donorId: string;
    amount: number;
    name: string;
    isAnonymous: boolean;
  }>;
}

export default function Home() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [filter, setFilter] = useState<'all' | 'available' | 'funded'>('all');

  useEffect(() => {
    fetchItems();
    // Create snowflakes after component mounts
    if (typeof window !== 'undefined') {
      setTimeout(() => {
        createSnowflakes();
      }, 100);
    }
  }, []);

  const createSnowflakes = () => {
    try {
      const snowflakes = ['❄️', '❅', '❆', '❄'];
      const container = document.getElementById('snowflakes');
      if (!container) return;

      // Clear existing snowflakes
      container.innerHTML = '';

      for (let i = 0; i < 30; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.textContent = snowflakes[Math.floor(Math.random() * snowflakes.length)];
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.animationDuration = (Math.random() * 3 + 2) + 's';
        snowflake.style.animationDelay = Math.random() * 2 + 's';
        snowflake.style.fontSize = (Math.random() * 10 + 10) + 'px';
        container.appendChild(snowflake);
      }
    } catch (error) {
      console.error('Error creating snowflakes:', error);
      // Silently fail - snowflakes are just decorative
    }
  };

  const fetchItems = async () => {
    try {
      const res = await fetch('/api/items');
      if (!res.ok) {
        throw new Error(`Failed to fetch items: ${res.statusText}`);
      }
      const data = await res.json();
      setItems(data || []);
    } catch (error) {
      console.error('Error fetching items:', error);
      setItems([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  };

  const filteredItems = items.filter((item) => {
    if (filter === 'available') return item.status === 'available';
    if (filter === 'funded') return item.status === 'funded';
    return true;
  });

  const getDonorDisplay = (item: Item) => {
    if (item.status !== 'funded') return null;
    
    if (item.donors.length === 0) return 'Anonymous';
    if (item.donors.length === 1) {
      return item.donors[0].name;
    }
    
    const names = item.donors
      .filter((d) => !d.isAnonymous)
      .map((d) => d.name);
    
    if (names.length === 0) return 'Multiple Anonymous Donors';
    if (names.length === item.donors.length) {
      return `Funded by: ${names.join(', ')}`;
    }
    return `Funded by: ${names.join(', ')} and ${item.donors.length - names.length} anonymous donor(s)`;
  };

  return (
    <div className="min-h-screen christmas-bg relative" style={{ zIndex: 0 }}>
      <div id="snowflakes" className="snowflakes-container"></div>
      
      <nav className="nav-christmas relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <span className="text-3xl">🎅</span>
              <span className="title-christmas">
                {process.env.NEXT_PUBLIC_APP_NAME || 'Be a Santa This Christmas'}
              </span>
            </h1>
            <Link
              href="/admin"
              className="text-white/70 hover:text-white/90 text-xs font-normal transition opacity-60 hover:opacity-100"
              title="Admin Login"
            >
              Admin
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <div className="text-center mb-8">
          <h2 className="text-5xl font-bold text-white mb-4 title-christmas drop-shadow-lg">
            🎅 Be a Santa This Christmas for a Senior Citizen Couple 🎅
          </h2>
          <div className="max-w-4xl mx-auto text-blue-50 drop-shadow-md space-y-4">
            <p className="text-xl leading-relaxed">
              This Christmas, we are creating a real-life crib—a fully furnished home—for an elderly brother and sister in <span className="font-semibold text-white">Maradu, Ernakulam</span>, to be handed over on <span className="font-semibold text-white">23rd December 2025</span>.
            </p>
            <p className="text-lg leading-relaxed">
              The house is ready; now we need your support to fill it with love and essentials. You can sponsor any item from the list—kitchen cabinets, wardrobe, diwan/sofa-cum-bed, single cots, mattresses, curtains, fans, LED lights, utensils, groceries, and other basic household needs.
            </p>
            <p className="text-xl font-semibold text-white mt-6 p-4 bg-red-600/30 rounded-lg border-2 border-red-400/50">
              Your contribution, big or small, will make you a true Santa, gifting comfort, dignity, and joy to these two senior citizens this Christmas. 🎁✨
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-4 mb-6 justify-center flex-wrap">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-3 rounded-lg font-medium transition filter-btn ${
              filter === 'all'
                ? 'active text-white'
                : 'bg-white/90 text-gray-700 hover:bg-white'
            }`}
          >
            🎁 All Items
          </button>
          <button
            onClick={() => setFilter('available')}
            className={`px-6 py-3 rounded-lg font-medium transition filter-btn ${
              filter === 'available'
                ? 'active text-white'
                : 'bg-white/90 text-gray-700 hover:bg-white'
            }`}
          >
            ⭐ Available
          </button>
          <button
            onClick={() => setFilter('funded')}
            className={`px-6 py-3 rounded-lg font-medium transition filter-btn ${
              filter === 'funded'
                ? 'active text-white'
                : 'bg-white/90 text-gray-700 hover:bg-white'
            }`}
          >
            ✅ Fully Funded
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-300"></div>
            <p className="text-white mt-4">Loading items...</p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-blue-50 text-lg">No items found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item._id}
                className={`christmas-card rounded-lg p-6 transition hover:scale-105 ${
                  item.status === 'funded' ? 'opacity-90' : ''
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-900 flex-1">{item.name}</h3>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      item.status === 'funded'
                        ? 'badge-funded'
                        : 'badge-available'
                    }`}
                  >
                    {item.status === 'funded' ? '✅ Funded' : '🎯 Available'}
                  </span>
                </div>

                <p className="text-gray-700 mb-4 text-sm">{item.description}</p>

                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600 font-medium">Total Required:</span>
                    <span className="font-bold text-red-600">₹{item.totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600 font-medium">Collected:</span>
                    <span className="font-bold text-green-600">
                      ₹{item.collectedAmount.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600 font-medium">Remaining:</span>
                    <span className="font-bold text-blue-600">
                      ₹{item.remainingAmount.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 mt-3 overflow-hidden">
                    <div
                      className="progress-christmas h-3 rounded-full transition-all"
                      style={{
                        width: `${Math.min(100, (item.collectedAmount / item.totalAmount) * 100)}%`,
                      }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 text-center">
                    {Math.round((item.collectedAmount / item.totalAmount) * 100)}% Complete
                  </p>
                </div>

                {item.status === 'funded' && (
                  <div className="mb-4 p-3 bg-green-50 rounded-lg border-2 border-green-300">
                    <p className="text-sm text-green-800 font-medium text-center">
                      🎉 {getDonorDisplay(item)}
                    </p>
                  </div>
                )}

                {item.status === 'available' && (
                  <button
                    onClick={() => setSelectedItem(item)}
                    className="w-full btn-christmas py-3 px-4 rounded-lg font-bold text-lg"
                  >
                    🎁 Donate Now
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </main>

      {selectedItem && (
        <DonationForm
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          onSuccess={() => {
            setSelectedItem(null);
            fetchItems();
          }}
        />
      )}
    </div>
  );
}
