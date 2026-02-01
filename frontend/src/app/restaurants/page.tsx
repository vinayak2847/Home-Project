'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { Restaurant } from '@/types';
import Link from 'next/link';

export default function RestaurantsPage() {
  const { isAuthenticated, user, logout } = useAuth();
  const router = useRouter();
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/');
      return;
    }
    fetchRestaurants();
  }, [isAuthenticated, router]);

  const fetchRestaurants = async () => {
    try {
      const response = await api.get('/restaurants');
      setRestaurants(response.data);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) return null;

  return (
    <div className="container">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1>Food Ordering App</h1>
          <p>Welcome, {user?.name} ({user?.role})</p>
          {user?.country && <p>Country: {user.country}</p>}
        </div>
        <div>
          <Link href="/orders" className="btn btn-secondary" style={{ marginRight: '10px' }}>
            My Orders
          </Link>
          {user?.role === 'admin' && (
            <Link href="/payments" className="btn btn-secondary" style={{ marginRight: '10px' }}>
              Payment Method
            </Link>
          )}
          <button onClick={logout} className="btn btn-danger">
            Logout
          </button>
        </div>
      </header>

      {loading ? (
        <div>Loading restaurants...</div>
      ) : (
        <div className="grid">
          {restaurants.map((restaurant) => (
            <div key={restaurant.id} className="card">
              <img
                src={restaurant.imageUrl}
                alt={restaurant.name}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `https://via.placeholder.com/400x200/cccccc/666666?text=${encodeURIComponent(restaurant.name)}`;
                }}
                style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px', marginBottom: '15px', backgroundColor: '#f0f0f0' }}
              />
              <h2>{restaurant.name}</h2>
              <p style={{ color: '#666', marginBottom: '15px' }}>{restaurant.description}</p>
              <p style={{ color: '#888', fontSize: '14px', marginBottom: '15px' }}>Country: {restaurant.country}</p>
              <Link href={`/restaurants/${restaurant.id}`} className="btn btn-primary">
                View Menu
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
