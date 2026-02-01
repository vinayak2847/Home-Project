'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/hooks/useCart';
import api from '@/lib/api';
import { MenuItem } from '@/types';

export default function CartPage() {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  const { cartItems, updateQuantity, removeFromCart, clearCart, getTotalPrice } = useCart();
  const [menuItems, setMenuItems] = useState<Record<number, MenuItem>>({});
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/');
      return;
    }
    fetchMenuItems();
  }, [isAuthenticated, router, cartItems]);

  const fetchMenuItems = async () => {
    const itemIds = [...new Set(cartItems.map((item) => item.menuItemId))];
    const itemsMap: Record<number, MenuItem> = {};
    
    for (const item of cartItems) {
      if (item.menuItem) {
        itemsMap[item.menuItemId] = item.menuItem;
      }
    }
    
    setMenuItems(itemsMap);
    setLoading(false);
  };

  const handleCreateOrder = async () => {
    if (cartItems.length === 0) return;
    
    setCreating(true);
    try {
      const orderData = {
        items: cartItems.map((item) => ({
          menuItemId: item.menuItemId,
          quantity: item.quantity,
        })),
      };
      
      const response = await api.post('/orders', orderData);
      clearCart();
      router.push(`/orders/${response.data.id}`);
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to create order');
    } finally {
      setCreating(false);
    }
  };

  if (!isAuthenticated) return null;

  const canPlaceOrder = user?.role === 'admin' || user?.role === 'manager';

  return (
    <div className="container">
      <header style={{ marginBottom: '30px' }}>
        <button onClick={() => router.push('/restaurants')} className="btn btn-secondary" style={{ marginBottom: '20px' }}>
          ← Back to Restaurants
        </button>
        <h1>Shopping Cart</h1>
      </header>

      {loading ? (
        <div>Loading...</div>
      ) : cartItems.length === 0 ? (
        <div className="card">
          <p>Your cart is empty</p>
          <button onClick={() => router.push('/restaurants')} className="btn btn-primary" style={{ marginTop: '20px' }}>
            Browse Restaurants
          </button>
        </div>
      ) : (
        <>
          <div className="card">
            {cartItems.map((item) => {
              const menuItem = menuItems[item.menuItemId] || item.menuItem;
              if (!menuItem) return null;
              
              return (
                <div key={item.menuItemId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', borderBottom: '1px solid #eee' }}>
                  <div style={{ flex: 1 }}>
                    <h3>{menuItem.name}</h3>
                    <p style={{ color: '#666' }}>{menuItem.description}</p>
                    <p style={{ fontSize: '18px', fontWeight: 'bold', marginTop: '10px' }}>
                      ${menuItem.price.toFixed(2)} × {item.quantity} = ${(menuItem.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button onClick={() => updateQuantity(item.menuItemId, item.quantity - 1)} className="btn btn-secondary">
                      -
                    </button>
                    <span style={{ fontSize: '18px', minWidth: '30px', textAlign: 'center' }}>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.menuItemId, item.quantity + 1)} className="btn btn-secondary">
                      +
                    </button>
                    <button onClick={() => removeFromCart(item.menuItemId)} className="btn btn-danger" style={{ marginLeft: '10px' }}>
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2>Total: ${getTotalPrice().toFixed(2)}</h2>
            </div>
            
            {!canPlaceOrder && (
              <div style={{ padding: '15px', backgroundColor: '#fff3cd', borderRadius: '5px', marginBottom: '20px' }}>
                <p style={{ color: '#856404' }}>
                  Only Admin and Managers can place orders. Your order will be saved as pending.
                </p>
              </div>
            )}
            
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={handleCreateOrder} className="btn btn-primary" disabled={creating} style={{ flex: 1 }}>
                {creating ? 'Creating Order...' : canPlaceOrder ? 'Place Order & Pay' : 'Create Order (Pending)'}
              </button>
              <button onClick={clearCart} className="btn btn-danger">
                Clear Cart
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
