'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { apiClient, getMediaUrl } from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';

export default function ListingDetailPage() {
    const params = useParams();
    const [listing, setListing] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (params.id) {
            fetchListing(params.id as string);
        }
    }, [params.id]);

    const fetchListing = async (id: string) => {
        try {
            const response = await apiClient.get(API_ENDPOINTS.LISTINGS.BY_ID(id));
            if (response.data.success) {
                setListing(response.data.data);
            }
        } catch (error) {
            console.error('Failed to fetch listing:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col">
                <Header />
                <main className="flex-1 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                </main>
                <Footer />
            </div>
        );
    }

    if (!listing) {
        return (
            <div className="min-h-screen flex flex-col">
                <Header />
                <main className="flex-1 flex items-center justify-center">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">Listing Not Found</h1>
                        <p className="text-gray-600">This listing may have been removed or doesn't exist.</p>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 bg-gray-50">
                <div className="container-custom py-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2">
                            {/* Media Gallery */}
                            <div className="space-y-4 mb-6">
                                {listing.media_urls && listing.media_urls.length > 0 ? (
                                    <div className="space-y-4">
                                        {listing.media_urls.map((media: any, index: number) => (
                                            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden bg-gray-200 relative">
                                                {media.type === 'video' ? (
                                                    <video
                                                        src={getMediaUrl(media.url)}
                                                        controls
                                                        className="w-full h-auto"
                                                    />
                                                ) : (
                                                    <img
                                                        src={getMediaUrl(media.url)}
                                                        alt={`${listing.title} - ${index + 1}`}
                                                        className="w-full h-auto object-cover"
                                                    />
                                                )}
                                                {listing.is_sponsored && index === 0 && (
                                                    <div className="absolute top-4 right-4">
                                                        <span className="badge badge-sponsored px-4 py-2">
                                                            ⭐ Sponsored
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="bg-white rounded-lg shadow-md aspect-[16/10] bg-gray-200 flex items-center justify-center text-gray-400">
                                        No media available
                                    </div>
                                )}
                            </div>

                            {/* Details */}
                            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                                    {listing.title}
                                </h1>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    <span className="badge badge-info">
                                        {listing.category}
                                    </span>
                                    <span className="badge bg-gray-100 text-gray-700">
                                        {listing.condition}
                                    </span>
                                    <span className={`badge ${listing.availability_status === 'AVAILABLE' ? 'badge-success' :
                                        listing.availability_status === 'RENTED' ? 'badge-warning' :
                                            'bg-gray-100 text-gray-700'
                                        }`}>
                                        {listing.availability_status}
                                    </span>
                                </div>

                                <div className="prose max-w-none mb-6">
                                    <h2 className="text-xl font-semibold mb-2">Description</h2>
                                    <p className="text-gray-700 whitespace-pre-line">
                                        {listing.description}
                                    </p>
                                </div>

                                <div className="border-t pt-6">
                                    <h2 className="text-xl font-semibold mb-4">Location</h2>
                                    <div className="flex items-start">
                                        <svg className="w-5 h-5 text-gray-400 mt-1 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <div>
                                            <p className="text-gray-900 font-medium">
                                                {listing.location.city}, {listing.location.state}
                                            </p>
                                            {listing.location.zip && (
                                                <p className="text-gray-600 text-sm">
                                                    {listing.location.zip}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Lister Info */}
                            {listing.lister_name && (
                                <div className="bg-white rounded-lg shadow-md p-6">
                                    <h2 className="text-xl font-semibold mb-4">Listed By</h2>
                                    <div className="flex items-center">
                                        <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                                            <span className="text-primary-700 font-semibold text-lg">
                                                {listing.lister_name.charAt(0)}
                                            </span>
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">
                                                {listing.lister_name}
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                Member since {new Date(listing.created_at).getFullYear()}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6">Pricing</h2>

                                <div className="space-y-4 mb-6">
                                    <div className="flex justify-between items-center pb-3 border-b">
                                        <span className="text-gray-600">Daily Rate</span>
                                        <span className="text-2xl font-bold text-accent-600">
                                            ${listing.daily_rate}
                                        </span>
                                    </div>

                                    {listing.weekly_rate && (
                                        <div className="flex justify-between items-center pb-3 border-b">
                                            <span className="text-gray-600">Weekly Rate</span>
                                            <span className="text-lg font-semibold text-gray-900">
                                                ${listing.weekly_rate}
                                            </span>
                                        </div>
                                    )}

                                    {listing.monthly_rate && (
                                        <div className="flex justify-between items-center pb-3 border-b">
                                            <span className="text-gray-600">Monthly Rate</span>
                                            <span className="text-lg font-semibold text-gray-900">
                                                ${listing.monthly_rate}
                                            </span>
                                        </div>
                                    )}

                                    <div className="flex justify-between items-center pt-2">
                                        <span className="text-gray-600">Security Deposit</span>
                                        <span className="text-lg font-semibold text-gray-900">
                                            ${listing.deposit_amount}
                                        </span>
                                    </div>
                                </div>

                                {listing.availability_status === 'AVAILABLE' && (
                                    <a
                                        href={`tel:${listing.phone_number}`}
                                        className="btn btn-primary w-full mb-3 flex items-center justify-center gap-2"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                        Call: {listing.phone_number}
                                    </a>
                                )}

                                <p className="text-xs text-gray-500 text-center">
                                    By contacting, you agree to our terms of service
                                </p>

                                <div className="mt-6 pt-6 border-t">
                                    <div className="flex items-center text-sm text-gray-600">
                                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                        {listing.view_count} views
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
