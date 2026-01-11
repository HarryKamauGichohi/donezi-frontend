'use client';

import { useState, useEffect } from 'react';

interface PromotionModalProps {
    listingId: string;
    listingTitle: string;
    onClose: () => void;
    onSuccess: () => void;
}

export default function PromotionModal({
    listingId,
    listingTitle,
    onClose,
    onSuccess,
}: PromotionModalProps) {
    const [duration, setDuration] = useState(7);
    const [amount, setAmount] = useState(10);
    const [paymentReference, setPaymentReference] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const pricing = [
        { days: 7, price: 10, savings: 0 },
        { days: 14, price: 18, savings: 2 },
        { days: 30, price: 35, savings: 5 },
    ];

    useEffect(() => {
        const selected = pricing.find(p => p.days === duration);
        if (selected) {
            setAmount(selected.price);
        }
    }, [duration]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!paymentReference.trim()) {
            setError('Please enter your payment reference');
            return;
        }

        setLoading(true);

        try {
            const response = await fetch('/api/promotions/request', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    listing_id: listingId,
                    duration_days: duration,
                    amount,
                    payment_reference: paymentReference,
                }),
            });

            const data = await response.json();

            if (data.success) {
                onSuccess();
            } else {
                setError(data.error?.message || 'Request failed');
            }
        } catch (err) {
            setError('Failed to submit request. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-6">
                        <h2 className="text-2xl font-bold text-gray-900">Promote Your Listing</h2>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Listing Info */}
                    <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-600">Promoting:</p>
                        <p className="font-medium text-gray-900">{listingTitle}</p>
                    </div>

                    {/* Pricing Plans */}
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                            Select Duration
                        </label>
                        <div className="space-y-3">
                            {pricing.map((plan) => (
                                <label
                                    key={plan.days}
                                    className={`block border-2 rounded-lg p-4 cursor-pointer transition-colors ${duration === plan.days
                                            ? 'border-primary-600 bg-primary-50'
                                            : 'border-gray-200 hover:border-primary-300'
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name="duration"
                                        value={plan.days}
                                        checked={duration === plan.days}
                                        onChange={(e) => setDuration(parseInt(e.target.value))}
                                        className="sr-only"
                                    />
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <span className="font-semibold text-lg">⭐ {plan.days} Days</span>
                                            {plan.savings > 0 && (
                                                <span className="ml-2 text-sm text-green-600">
                                                    (Save ${plan.savings}!)
                                                </span>
                                            )}
                                        </div>
                                        <span className="text-2xl font-bold text-accent-600">
                                            ${plan.price}
                                        </span>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Payment Instructions */}
                    <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h3 className="font-semibold text-blue-900 mb-2">Payment Instructions</h3>
                        <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
                            <li>Send ${amount} via your preferred payment method</li>
                            <li>Reference: <code className="bg-blue-100 px-2 py-1 rounded">LISTING-{listingId.slice(0, 8)}</code></li>
                            <li>Enter your payment confirmation number below</li>
                        </ol>
                        <p className="text-xs text-blue-600 mt-2">
                            * Payment will be verified by admin before approval
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {/* Payment Reference */}
                        <div className="mb-6">
                            <label htmlFor="paymentRef" className="block text-sm font-medium text-gray-700 mb-2">
                                Payment Reference / Transaction ID
                            </label>
                            <input
                                type="text"
                                id="paymentRef"
                                className="input"
                                placeholder="e.g., TXN123456789"
                                value={paymentReference}
                                onChange={(e) => setPaymentReference(e.target.value)}
                                required
                            />
                            <p className="text-xs text-gray-500 mt-1">
                                Enter the transaction ID or reference number from your payment
                            </p>
                        </div>

                        {/* Error */}
                        {error && (
                            <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                                {error}
                            </div>
                        )}

                        {/* Buttons */}
                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={onClose}
                                className="btn btn-outline flex-1"
                                disabled={loading}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="btn btn-primary flex-1"
                                disabled={loading}
                            >
                                {loading ? 'Submitting...' : 'Submit Request'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
