'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { Restaurant, MenuItem, OrderItem } from '@/types';
import { useCart } from '@/hooks/useCart';

export default function RestaurantMenuPage() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const params = useParams();
  const { addToCart, cartItems, getItemQuantity } = useCart();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/');
      return;
    }
    fetchRestaurant();
  }, [isAuthenticated, router, params.id]);

  const fetchRestaurant = async () => {
    try {
      const response = await api.get(`/restaurants/${params.id}`);
      setRestaurant(response.data);
      setMenuItems(response.data.menuItems || []);
    } catch (error) {
      console.error('Error fetching restaurant:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (menuItem: MenuItem) => {
    addToCart(menuItem);
  };

  if (!isAuthenticated) return null;

  return (
    <div className="container">
      <header style={{ marginBottom: '30px' }}>
        <button onClick={() => router.push('/restaurants')} className="btn btn-secondary" style={{ marginBottom: '20px' }}>
          ← Back to Restaurants
        </button>
        {loading ? (
          <div>Loading...</div>
        ) : restaurant ? (
          <>
            <h1>{restaurant.name}</h1>
            <p style={{ color: '#666', marginBottom: '20px' }}>{restaurant.description}</p>
          </>
        ) : (
          <div>Restaurant not found</div>
        )}
      </header>

      {restaurant && (
        <div className="grid">
          {menuItems.map((item) => (
            <div key={item.id} className="card">
              <img
                src={item.imageUrl}
                alt={item.name}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `https://via.placeholder.com/400x200/cccccc/666666?text=${encodeURIComponent(item.name)}`;
                }}
                style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px', marginBottom: '15px', backgroundColor: '#f0f0f0' }}
              />
              <h3>{item.name}</h3>
              <p style={{ color: '#666', marginBottom: '10px' }}>{item.description}</p>
              <p style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '15px' }}>
                ${item.price.toFixed(2)}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button
                  onClick={() => handleAddToCart(item)}
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                >
                  Add to Cart
                </button>
                {getItemQuantity(item.id) > 0 && (
                  <span style={{ fontSize: '18px', fontWeight: 'bold' }}>
                    {getItemQuantity(item.id)} in cart
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {cartItems.length > 0 && (
        <div style={{ position: 'fixed', bottom: '20px', right: '20px' }}>
          <button
            onClick={() => router.push('/cart')}
            className="btn btn-success"
            style={{ padding: '15px 30px', fontSize: '18px' }}
          >
            View Cart ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})
          </button>
        </div>
      )}
    </div>
  );
}
