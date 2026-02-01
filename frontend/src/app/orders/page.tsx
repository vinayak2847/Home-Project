'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { Order } from '@/types';
import Link from 'next/link';

export default function OrdersPage() {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/');
      return;
    }
    fetchOrders();
  }, [isAuthenticated, router]);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/orders');
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlaceOrder = async (orderId: number) => {
    try {
      await api.patch(`/orders/${orderId}/place`);
      fetchOrders();
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to place order');
    }
  };

  const handleCancelOrder = async (orderId: number) => {
    if (!confirm('Are you sure you want to cancel this order?')) return;
    
    try {
      await api.patch(`/orders/${orderId}/cancel`);
      fetchOrders();
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to cancel order');
    }
  };

  if (!isAuthenticated) return null;

  const canPlaceOrCancel = user?.role === 'admin' || user?.role === 'manager';

  return (
    <div className="container">
      <header style={{ marginBottom: '30px' }}>
        <button onClick={() => router.push('/restaurants')} className="btn btn-secondary" style={{ marginBottom: '20px' }}>
          ← Back to Restaurants
        </button>
        <h1>Orders</h1>
      </header>

      {loading ? (
        <div>Loading orders...</div>
      ) : orders.length === 0 ? (
        <div className="card">
          <p>No orders found</p>
        </div>
      ) : (
        <div>
          {orders.map((order) => (
            <div key={order.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '15px' }}>
                <div>
                  <h2>Order #{order.id}</h2>
                  <p style={{ color: '#666' }}>
                    Status: <strong style={{ 
                      color: order.status === 'placed' ? 'green' : order.status === 'cancelled' ? 'red' : 'orange' 
                    }}>
                      {order.status.toUpperCase()}
                    </strong>
                  </p>
                  <p style={{ color: '#666' }}>Total: ${order.totalAmount.toFixed(2)}</p>
                  <p style={{ color: '#666', fontSize: '14px' }}>
                    Created: {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
                <div>
                  <Link href={`/orders/${order.id}`} className="btn btn-primary" style={{ marginRight: '10px' }}>
                    View Details
                  </Link>
                  {canPlaceOrCancel && order.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handlePlaceOrder(order.id)}
                        className="btn btn-success"
                        style={{ marginRight: '10px' }}
                      >
                        Place Order
                      </button>
                    </>
                  )}
                  {canPlaceOrCancel && order.status === 'placed' && (
                    <button
                      onClick={() => handleCancelOrder(order.id)}
                      className="btn btn-danger"
                    >
                      Cancel Order
                    </button>
                  )}
                </div>
              </div>
              <div>
                <h3>Items:</h3>
                <ul>
                  {order.orderItems.map((item, idx) => (
                    <li key={idx} style={{ marginBottom: '10px' }}>
                      {item.menuItem?.name || `Item ${item.menuItemId}`} - 
                      Quantity: {item.quantity} - 
                      Price: ${item.price.toFixed(2)} each
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
