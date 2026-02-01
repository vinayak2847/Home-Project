'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { Order } from '@/types';

export default function OrderDetailPage() {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  const params = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/');
      return;
    }
    fetchOrder();
  }, [isAuthenticated, router, params.id]);

  const fetchOrder = async () => {
    try {
      const response = await api.get(`/orders/${params.id}`);
      setOrder(response.data);
    } catch (error: any) {
      if (error.response?.status === 403) {
        alert('Access denied: You do not have permission to view this order');
        router.push('/orders');
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePlaceOrder = async () => {
    if (!order) return;
    try {
      await api.patch(`/orders/${order.id}/place`);
      fetchOrder();
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to place order');
    }
  };

  const handleCancelOrder = async () => {
    if (!order) return;
    if (!confirm('Are you sure you want to cancel this order?')) return;
    
    try {
      await api.patch(`/orders/${order.id}/cancel`);
      fetchOrder();
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to cancel order');
    }
  };

  if (!isAuthenticated) return null;

  const canPlaceOrCancel = user?.role === 'admin' || user?.role === 'manager';

  return (
    <div className="container">
      <header style={{ marginBottom: '30px' }}>
        <button onClick={() => router.push('/orders')} className="btn btn-secondary" style={{ marginBottom: '20px' }}>
          ← Back to Orders
        </button>
        {loading ? (
          <div>Loading...</div>
        ) : order ? (
          <>
            <h1>Order #{order.id}</h1>
            <p style={{ color: '#666' }}>
              Status: <strong style={{ 
                color: order.status === 'placed' ? 'green' : order.status === 'cancelled' ? 'red' : 'orange' 
              }}>
                {order.status.toUpperCase()}
              </strong>
            </p>
          </>
        ) : (
          <div>Order not found</div>
        )}
      </header>

      {order && (
        <div className="card">
          <div style={{ marginBottom: '20px' }}>
            <h2>Order Details</h2>
            <p><strong>Total Amount:</strong> ${order.totalAmount.toFixed(2)}</p>
            <p><strong>Created:</strong> {new Date(order.createdAt).toLocaleString()}</p>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <h3>Items:</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {order.orderItems.map((item, idx) => (
                <li key={idx} style={{ padding: '15px', borderBottom: '1px solid #eee', marginBottom: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                      <h4>{item.menuItem?.name || `Item ${item.menuItemId}`}</h4>
                      <p style={{ color: '#666' }}>{item.menuItem?.description}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p><strong>Quantity:</strong> {item.quantity}</p>
                      <p><strong>Price:</strong> ${item.price.toFixed(2)} each</p>
                      <p><strong>Subtotal:</strong> ${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {canPlaceOrCancel && (
            <div style={{ display: 'flex', gap: '10px' }}>
              {order.status === 'pending' && (
                <button onClick={handlePlaceOrder} className="btn btn-success">
                  Place Order & Pay
                </button>
              )}
              {order.status === 'placed' && (
                <button onClick={handleCancelOrder} className="btn btn-danger">
                  Cancel Order
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
