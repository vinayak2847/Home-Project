'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { PaymentMethod } from '@/types';

export default function PaymentsPage() {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardHolderName: '',
    expiryDate: '',
    cvv: '',
  });

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/');
      return;
    }
    
    if (user?.role !== 'admin') {
      alert('Only Admin can update payment method');
      router.push('/restaurants');
      return;
    }
    
    fetchPaymentMethod();
  }, [isAuthenticated, router, user]);

  const fetchPaymentMethod = async () => {
    try {
      const response = await api.get('/payments/method');
      if (response.data) {
        setPaymentMethod(response.data);
        setFormData({
          cardNumber: response.data.cardNumber,
          cardHolderName: response.data.cardHolderName,
          expiryDate: response.data.expiryDate,
          cvv: response.data.cvv,
        });
      }
    } catch (error) {
      console.error('Error fetching payment method:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      const response = await api.put('/payments/method', formData);
      setPaymentMethod(response.data);
      alert('Payment method updated successfully!');
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to update payment method');
    } finally {
      setSaving(false);
    }
  };

  if (!isAuthenticated || user?.role !== 'admin') return null;

  return (
    <div className="container">
      <header style={{ marginBottom: '30px' }}>
        <button onClick={() => router.push('/restaurants')} className="btn btn-secondary" style={{ marginBottom: '20px' }}>
          ← Back to Restaurants
        </button>
        <h1>Payment Method</h1>
        <p style={{ color: '#666' }}>Only Admin can update payment method</p>
      </header>

      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="card">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Card Number (16 digits)</label>
              <input
                type="text"
                value={formData.cardNumber}
                onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value.replace(/\D/g, '').slice(0, 16) })}
                required
                pattern="\d{16}"
                placeholder="1234567890123456"
              />
            </div>

            <div className="form-group">
              <label>Card Holder Name</label>
              <input
                type="text"
                value={formData.cardHolderName}
                onChange={(e) => setFormData({ ...formData, cardHolderName: e.target.value })}
                required
                placeholder="John Doe"
              />
            </div>

            <div className="form-group">
              <label>Expiry Date (MM/YY)</label>
              <input
                type="text"
                value={formData.expiryDate}
                onChange={(e) => {
                  let value = e.target.value.replace(/\D/g, '');
                  if (value.length >= 2) {
                    value = value.slice(0, 2) + '/' + value.slice(2, 4);
                  }
                  setFormData({ ...formData, expiryDate: value });
                }}
                required
                pattern="\d{2}/\d{2}"
                placeholder="12/25"
                maxLength={5}
              />
            </div>

            <div className="form-group">
              <label>CVV (3 digits)</label>
              <input
                type="text"
                value={formData.cvv}
                onChange={(e) => setFormData({ ...formData, cvv: e.target.value.replace(/\D/g, '').slice(0, 3) })}
                required
                pattern="\d{3}"
                placeholder="123"
                maxLength={3}
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={saving} style={{ width: '100%' }}>
              {saving ? 'Saving...' : paymentMethod ? 'Update Payment Method' : 'Save Payment Method'}
            </button>
          </form>

          {paymentMethod && (
            <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
              <h3>Current Payment Method</h3>
              <p><strong>Card Number:</strong> **** **** **** {paymentMethod.cardNumber.slice(-4)}</p>
              <p><strong>Card Holder:</strong> {paymentMethod.cardHolderName}</p>
              <p><strong>Expiry:</strong> {paymentMethod.expiryDate}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
