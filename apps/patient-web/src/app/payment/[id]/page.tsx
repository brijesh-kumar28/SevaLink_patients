'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button, Card, CardContent, CardHeader, CardTitle } from '@sevalink/ui';
import { patientApi, type Emergency, type Payment } from '@sevalink/api-client';
import { formatCurrency } from '@sevalink/utils';

export default function PaymentPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [emergency, setEmergency] = useState<Emergency | null>(null);
  const [amount, setAmount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadEmergency();
  }, [id]);

  const loadEmergency = async () => {
    try {
      const data = await patientApi.getEmergency(id);
      setEmergency(data);
      // In production, amount would come from backend
      setAmount(500); // Placeholder
    } catch (error) {
      console.error('Failed to load emergency:', error);
    }
  };

  const handlePayment = async () => {
    setLoading(true);
    try {
      await patientApi.processPayment(id, amount, paymentMethod);
      router.push(`/tracking/${id}`);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!emergency) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Payment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Emergency ID</p>
              <p className="font-medium">{emergency.id}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-1">Amount</p>
              <p className="text-2xl font-bold">{formatCurrency(amount)}</p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Payment Method
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full px-3 py-2 border rounded-md"
              >
                <option value="card">Card</option>
                <option value="upi">UPI</option>
                <option value="wallet">Wallet</option>
              </select>
            </div>

            <div className="flex gap-4">
              <Button variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
              <Button onClick={handlePayment} disabled={loading}>
                {loading ? 'Processing...' : 'Pay Now'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}



