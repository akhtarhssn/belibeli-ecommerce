'use client';

import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
import { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { api } from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function CheckoutForm({ subtotal }: { subtotal: number }) {
  const stripe = useStripe();
  const elements = useElements();
  const { cartItems } = useCart();
  const router = useRouter();

  const [clientSecret, setClientSecret] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (subtotal > 0) {
      api.post('/orders/create-payment-intent', { amount: subtotal })
        .then(res => setClientSecret(res.data.clientSecret))
        .catch(err => console.error('Error creating payment intent', err));
    }
  }, [subtotal]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements || !clientSecret) return;

    setIsProcessing(true);
    setError(null);

    const card = elements.getElement(CardElement);

    if (card == null) {
      setIsProcessing(false);
      return;
    }

    const { paymentIntent, error: stripeError } = await stripe.confirmCardPayment(
      clientSecret,
      {
        payment_method: {
          card: card,
          billing_details: {
            name: 'Customer Name', // You can add actual user data here
          },
        },
      }
    );

    if (stripeError) {
      setError(stripeError.message || 'An error occurred during payment.');
      setIsProcessing(false);
      return;
    }

    if (paymentIntent.status === 'succeeded') {
      // Create order in backend
      try {
        const orderData = {
          products: cartItems.map(item => ({
            product: item.productId,
            quantity: item.quantity,
          })),
          totalPrice: subtotal,
          status: 'Pending',
          paymentStatus: 'Paid',
          transactionId: paymentIntent.id,
        };

        await api.post('/orders', orderData);
        router.push('/dashboard/buyer/orders');
      } catch (err: any) {
        setError(err.message || 'Payment succeeded but order creation failed.');
      }
    }

    setIsProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <label className="block text-sm font-bold text-gray-700 mb-4 uppercase tracking-widest text-[10px]">
          Credit or Debit Card
        </label>
        <div className="p-4 border border-gray-200 rounded-xl bg-gray-50 focus-within:ring-2 focus-within:ring-gray-900 transition-all">
          <CardElement 
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#111827',
                  '::placeholder': {
                    color: '#9ca3af',
                  },
                },
                invalid: {
                  color: '#ef4444',
                },
              },
            }}
          />
        </div>
        {error && <p className="text-red-500 text-xs font-bold mt-3">{error}</p>}
      </div>

      <button
        type="submit"
        disabled={!stripe || isProcessing || !clientSecret}
        className={`w-full py-4 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-bold text-sm shadow-lg mb-4 transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed`}
      >
        {isProcessing ? 'Processing...' : `Pay Rp${subtotal.toFixed(3)}`}
      </button>
    </form>
  );
}
