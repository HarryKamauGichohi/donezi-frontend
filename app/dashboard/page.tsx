'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { useAuth } from '@/lib/auth/authContext';
import { apiClient, getMediaUrl } from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';

export default function DashboardPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { user, loading: authLoading } = useAuth();
    const [listings, setListings] = useState<any[]>([]);
    const [promotionRequests, setPromotionRequests] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'listings' | 'promotions'>('listings');
    const [showLoginSuccess, setShowLoginSuccess] = useState(false);

    useEffect(() => {
        if (searchParams.get('login') === 'success') {
            setShowLoginSuccess(true);
            const timer = setTimeout(() => setShowLoginSuccess(false), 5000);
            return () => clearTimeout(timer);
        }
    }, [searchParams]);

    useEffect(() => {
        if (!authLoading && !user) {
            router.push('/auth/login');
        } else if (user) {
            fetchData();
        }
    }, [user, authLoading]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [listingsRes, promotionsRes] = await Promise.all([
                apiClient.get(API_ENDPOINTS.LISTINGS.MY_LISTINGS),
                apiClient.get(API_ENDPOINTS.PROMOTIONS.MY_REQUESTS),
            ]);

            if (listingsRes.data.success) {
                setListings(listingsRes.data.data);
            }
            if (promotionsRes.data.success) {
                setPromotionRequests(promotionsRes.data.data);
            }
        } catch (error) {
            console.error('Failed to fetch data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (authLoading || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 bg-gray-50">
                {showLoginSuccess && (
                    <div className="bg-green-100 border-b border-green-200 py-3">
                        <div className="container-custom flex items-center justify-between text-green-800">
                            <div className="flex items-center">
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="font-medium">Successfully logged in!</span>
                            </div>
                            <button onClick={() => setShowLoginSuccess(false)} className="text-green-600 hover:text-green-800">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                    </div>
                )}

                {/* Page Header */}
                <div className="bg-white border-b">
                    <div className="container-custom py-8">
                        <h1 className="text-3xl font-bold text-primary-800 mb-2">
                            My Dashboard
                        </h1>
                        <p className="text-gray-600">
                            Welcome back, {user.firstName}!
                        </p>
                    </div>
                </div>

                <div className="container-custom py-8">
                    {/* Quick Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 mb-1">Total Listings</p>
                                    <p className="text-3xl font-bold text-primary-700">
                                        {listings.length}
                                    </p>
                                </div>
                                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 mb-1">Active Listings</p>
                                    <p className="text-3xl font-bold text-green-600">
                                        {listings.filter(l => l.is_active).length}
                                    </p>
                                </div>
                                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 mb-1">Sponsored</p>
                                    <p className="text-3xl font-bold text-accent-600">
                                        {listings.filter(l => l.is_sponsored).length}
                                    </p>
                                </div>
                                <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="bg-white rounded-lg shadow-sm mb-6">
                        <div className="border-b">
                            <div className="flex">
                                <button
                                    onClick={() => setActiveTab('listings')}
                                    className={`px-6 py-4 font-medium border-b-2 transition-colors ${activeTab === 'listings'
                                        ? 'border-primary-600 text-primary-600'
                                        : 'border-transparent text-gray-600 hover:text-gray-900'
                                        }`}
                                >
                                    My Listings
                                </button>
                                <button
                                    onClick={() => setActiveTab('promotions')}
                                    className={`px-6 py-4 font-medium border-b-2 transition-colors ${activeTab === 'promotions'
                                        ? 'border-primary-600 text-primary-600'
                                        : 'border-transparent text-gray-600 hover:text-gray-900'
                                        }`}
                                >
                                    Promotion Requests
                                </button>
                            </div>
                        </div>

                        <div className="p-6">
                            {loading ? (
                                <div className="flex items-center justify-center py-12">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                                </div>
                            ) : activeTab === 'listings' ? (
                                <div>
                                    <div className="flex justify-between items-center mb-6">
                                        <h2 className="text-xl font-semibold">Your Listings</h2>
                                        <Link href="/listing/new" className="btn btn-primary">
                                            + Create Listing
                                        </Link>
                                    </div>

                                    {listings.length === 0 ? (
                                        <div className="text-center py-12">
                                            <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                                            </svg>
                                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                                No listings yet
                                            </h3>
                                            <p className="text-gray-600 mb-4">
                                                Create your first listing to start earning!
                                            </p>
                                            <Link href="/listing/new" className="btn btn-primary">
                                                Create Your First Listing
                                            </Link>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            {listings.map((listing) => (
                                                <div
                                                    key={listing.id}
                                                    className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                                                >
                                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                                        <div className="flex-1 mb-4 md:mb-0">
                                                            <div className="flex items-start gap-3">
                                                                <div className="w-20 h-20 bg-gray-200 rounded flex-shrink-0">
                                                                    {listing.media_urls && listing.media_urls.length > 0 && (
                                                                        <img
                                                                            src={getMediaUrl(listing.media_urls[0].url)}
                                                                            alt={listing.title}
                                                                            className="w-full h-full object-cover rounded"
                                                                        />
                                                                    )}
                                                                </div>
                                                                <div className="flex-1">
                                                                    <h3 className="font-semibold text-lg mb-1">
                                                                        {listing.title}
                                                                    </h3>
                                                                    <div className="flex flex-wrap gap-2 mb-2">
                                                                        <span className={`badge text-xs ${listing.is_active ? 'badge-success' : 'bg-gray-200 text-gray-700'
                                                                            }`}>
                                                                            {listing.is_active ? 'Active' : 'Inactive'}
                                                                        </span>
                                                                        {listing.is_sponsored && (
                                                                            <span className="badge badge-sponsored text-xs">
                                                                                Sponsored
                                                                            </span>
                                                                        )}
                                                                        <span className="badge badge-info text-xs">
                                                                            {listing.category}
                                                                        </span>
                                                                    </div>
                                                                    <p className="text-sm text-gray-600">
                                                                        ${listing.daily_rate}/day · {listing.view_count} views
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className="flex gap-2">
                                                            <Link
                                                                href={`/listing/${listing.id}`}
                                                                className="btn btn-outline"
                                                            >
                                                                View
                                                            </Link>
                                                            {!listing.is_sponsored && (
                                                                <button className="btn bg-accent-500 text-white hover:bg-accent-600">
                                                                    Promote
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div>
                                    <h2 className="text-xl font-semibold mb-6">Promotion Requests</h2>

                                    {promotionRequests.length === 0 ? (
                                        <div className="text-center py-12">
                                            <p className="text-gray-600">No promotion requests yet</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            {promotionRequests.map((request) => (
                                                <div
                                                    key={request.id}
                                                    className="border rounded-lg p-4"
                                                >
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <h3 className="font-semibold mb-1">
                                                                {request.listing_title}
                                                            </h3>
                                                            <p className="text-sm text-gray-600 mb-2">
                                                                Duration: {request.duration_days} days · Amount: ${request.amount}
                                                            </p>
                                                            <span className={`badge text-xs ${request.status === 'PENDING' ? 'badge-warning' :
                                                                request.status === 'APPROVED' ? 'badge-success' :
                                                                    request.status === 'REJECTED' ? 'badge-error' :
                                                                        'bg-gray-200 text-gray-700'
                                                                }`}>
                                                                {request.status}
                                                            </span>
                                                        </div>
                                                        <p className="text-sm text-gray-500">
                                                            {new Date(request.created_at).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                    {request.review_notes && (
                                                        <div className="mt-3 pt-3 border-t">
                                                            <p className="text-sm text-gray-600">
                                                                <strong>Admin Note:</strong> {request.review_notes}
                                                            </p>
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}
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
