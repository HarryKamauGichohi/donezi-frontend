'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import ImageUploader from '@/components/listings/ImageUploader';
import { apiClient } from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { useAuth } from '@/lib/auth/authContext';

const CATEGORIES = [
    'KITCHEN',
    'LAUNDRY',
    'COOLING',
    'HEATING',
    'OUTDOOR',
    'CLEANING',
    'OTHER',
];

const CONDITIONS = [
    'NEW',
    'LIKE_NEW',
    'GOOD',
    'FAIR',
];

export default function NewListingPage() {
    const router = useRouter();
    const { user } = useAuth();
    const [step, setStep] = useState(1);
    const [listingId, setListingId] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'OTHER',
        condition: 'GOOD',
        daily_rate: '',
        weekly_rate: '',
        monthly_rate: '',
        deposit_amount: '',
        location: {
            city: '',
            state: '',
            address: '',
            zip: '',
        },
        phone_number: '',
    });

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await apiClient.post(API_ENDPOINTS.LISTINGS.CREATE, {
                ...formData,
                daily_rate: parseFloat(formData.daily_rate),
                weekly_rate: formData.weekly_rate ? parseFloat(formData.weekly_rate) : undefined,
                monthly_rate: formData.monthly_rate ? parseFloat(formData.monthly_rate) : undefined,
                deposit_amount: parseFloat(formData.deposit_amount),
            });

            if (response.data.success) {
                setListingId(response.data.data.id);
                setStep(2);
            }
        } catch (err: any) {
            setError(err.response?.data?.error?.message || 'Failed to create listing. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleMediaUpload = async (files: { images: File[]; video: File | null }) => {
        if (!listingId) return;

        const uploadData = new FormData();
        files.images.forEach((image) => {
            uploadData.append('images', image);
        });
        if (files.video) {
            uploadData.append('video', files.video);
        }

        try {
            await apiClient.post(`/listings/${listingId}/upload`, uploadData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            router.push(`/listing/${listingId}`);
        } catch (err: any) {
            throw new Error(err.response?.data?.error?.message || 'Failed to upload media.');
        }
    };

    if (!user) {
        return (
            <div className="min-h-screen flex flex-col">
                <Header />
                <main className="flex-1 flex items-center justify-center p-4">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold mb-4">Please log in to create a listing</h1>
                        <button onClick={() => router.push('/auth/login')} className="btn btn-primary">
                            Go to Login
                        </button>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 bg-gray-50 py-12">
                <div className="container-custom max-w-3xl">
                    <div className="bg-white rounded-xl shadow-md overflow-hidden">
                        <div className="bg-primary-800 px-8 py-6 text-white">
                            <h1 className="text-2xl font-bold">Create New Listing</h1>
                            <p className="text-primary-100 mt-1">
                                {step === 1 ? 'Step 1: Listing Details' : 'Step 2: Upload Media'}
                            </p>
                        </div>

                        <div className="p-8">
                            {error && (
                                <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                                    {error}
                                </div>
                            )}

                            {step === 1 ? (
                                <form onSubmit={handleFormSubmit} className="space-y-6">
                                    {/* Basic Info */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                                            <input
                                                required
                                                type="text"
                                                className="input"
                                                placeholder="e.g., Samsung Galaxy S21"
                                                value={formData.title}
                                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            />
                                        </div>

                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Contact Phone Number</label>
                                            <input
                                                required
                                                type="tel"
                                                className="input"
                                                placeholder="e.g., +1 234 567 8900"
                                                value={formData.phone_number}
                                                onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
                                            />
                                            <p className="text-xs text-gray-500 mt-1">This number will be shown to potential renters.</p>
                                        </div>

                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                            <textarea
                                                required
                                                rows={4}
                                                className="input"
                                                placeholder="Describe your item, including any specific features or rules..."
                                                value={formData.description}
                                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                            <select
                                                className="input"
                                                value={formData.category}
                                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                            >
                                                {CATEGORIES.map(cat => (
                                                    <option key={cat} value={cat}>{cat.replace('_', ' ')}</option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Condition</label>
                                            <select
                                                className="input"
                                                value={formData.condition}
                                                onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                                            >
                                                {CONDITIONS.map(cond => (
                                                    <option key={cond} value={cond}>{cond.replace('_', ' ')}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    {/* Pricing */}
                                    <div className="pt-6 border-t">
                                        <h3 className="text-lg font-semibold mb-4">Pricing & Deposit</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Daily Rate ($)</label>
                                                <input
                                                    required
                                                    type="number"
                                                    step="0.01"
                                                    className="input"
                                                    value={formData.daily_rate}
                                                    onChange={(e) => setFormData({ ...formData, daily_rate: e.target.value })}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Deposit Amount ($)</label>
                                                <input
                                                    required
                                                    type="number"
                                                    step="0.01"
                                                    className="input"
                                                    value={formData.deposit_amount}
                                                    onChange={(e) => setFormData({ ...formData, deposit_amount: e.target.value })}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Weekly Rate ($, optional)</label>
                                                <input
                                                    type="number"
                                                    step="0.01"
                                                    className="input"
                                                    value={formData.weekly_rate}
                                                    onChange={(e) => setFormData({ ...formData, weekly_rate: e.target.value })}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Rate ($, optional)</label>
                                                <input
                                                    type="number"
                                                    step="0.01"
                                                    className="input"
                                                    value={formData.monthly_rate}
                                                    onChange={(e) => setFormData({ ...formData, monthly_rate: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Location */}
                                    <div className="pt-6 border-t">
                                        <h3 className="text-lg font-semibold mb-4">Location</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="md:col-span-2">
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                                                <input
                                                    required
                                                    type="text"
                                                    className="input"
                                                    value={formData.location.address}
                                                    onChange={(e) => setFormData({
                                                        ...formData,
                                                        location: { ...formData.location, address: e.target.value }
                                                    })}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                                                <input
                                                    required
                                                    type="text"
                                                    className="input"
                                                    value={formData.location.city}
                                                    onChange={(e) => setFormData({
                                                        ...formData,
                                                        location: { ...formData.location, city: e.target.value }
                                                    })}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">State / Province</label>
                                                <input
                                                    required
                                                    type="text"
                                                    className="input"
                                                    value={formData.location.state}
                                                    onChange={(e) => setFormData({
                                                        ...formData,
                                                        location: { ...formData.location, state: e.target.value }
                                                    })}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Zip / Postal Code</label>
                                                <input
                                                    required
                                                    type="text"
                                                    className="input"
                                                    value={formData.location.zip}
                                                    onChange={(e) => setFormData({
                                                        ...formData,
                                                        location: { ...formData.location, zip: e.target.value }
                                                    })}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-6">
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="btn btn-primary w-full py-3"
                                        >
                                            {loading ? 'Creating...' : 'Continue to Media Upload'}
                                        </button>
                                    </div>
                                </form>
                            ) : (
                                <div className="space-y-6">
                                    <div className="bg-blue-50 p-4 rounded-lg text-blue-800 text-sm">
                                        Listing created! Now add some photos and optionally a video to make it stand out.
                                    </div>
                                    <ImageUploader onUpload={handleMediaUpload} />
                                    <button
                                        onClick={() => router.push(`/listing/${listingId}`)}
                                        className="btn btn-outline w-full py-3"
                                    >
                                        Skip for now and finish
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
