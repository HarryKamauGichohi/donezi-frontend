'use client';

import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import ListingCard from '@/components/listings/ListingCard';
import { apiClient } from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';

export default function HomePage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [location, setLocation] = useState('');
    const [featuredListings, setFeaturedListings] = useState<any[]>([]);
    const [loadingFeatured, setLoadingFeatured] = useState(true);

    useEffect(() => {
        fetchFeaturedListings();
    }, []);

    const fetchFeaturedListings = async () => {
        try {
            const response = await apiClient.get(API_ENDPOINTS.LISTINGS.FEATURED);
            if (response.data.success) {
                setFeaturedListings(response.data.data);
            }
        } catch (error) {
            console.error('Failed to fetch featured listings:', error);
        } finally {
            setLoadingFeatured(false);
        }
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        // Redirect to browse page with search params
        window.location.href = `/browse?appliance_name=${searchQuery}&city=${location}`;
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1">
                {/* Hero Section */}
                <section className="bg-gradient-to-r from-primary-700 to-primary-900 text-white">
                    <div className="container-custom py-16 md:py-24">
                        <div className="max-w-3xl mx-auto text-center">
                            <h1 className="text-4xl md:text-6xl font-bold mb-6">
                                Rent, List, <span className="text-accent-400">Earn!</span>
                            </h1>
                            <p className="text-xl md:text-2xl mb-8 text-primary-100">
                                Rent out your appliances, or find the perfect device to rent!
                            </p>

                            {/* Search Bar */}
                            <form onSubmit={handleSearch} className="bg-white rounded-lg shadow-lg p-4 flex flex-col md:flex-row gap-3">
                                <div className="flex-1 relative">
                                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                    <input
                                        type="text"
                                        placeholder="What are you looking for?"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    />
                                </div>
                                <div className="md:w-48 relative">
                                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <input
                                        type="text"
                                        placeholder="Location"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    />
                                </div>
                                <button type="submit" className="btn btn-primary whitespace-nowrap">
                                    Search
                                </button>
                            </form>
                        </div>
                    </div>
                </section>

                {/* How It Works */}
                <section className="section-padding bg-white">
                    <div className="container-custom">
                        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">How It Works</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {/* Step 1 */}
                            <div className="text-center">
                                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold text-primary-700">1</span>
                                </div>
                                <h3 className="text-xl font-semibold mb-2">Create an Account</h3>
                                <p className="text-gray-600">Sign up and list your appliance.</p>
                            </div>

                            {/* Step 2 */}
                            <div className="text-center">
                                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold text-primary-700">2</span>
                                </div>
                                <h3 className="text-xl font-semibold mb-2">Upload Photos & Set Price</h3>
                                <p className="text-gray-600">Add details and set your rental price.</p>
                            </div>

                            {/* Step 3 */}
                            <div className="text-center">
                                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold text-primary-700">3</span>
                                </div>
                                <h3 className="text-xl font-semibold mb-2">Rent Out & Earn Money</h3>
                                <p className="text-gray-600">Get inquiries and start earning.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Featured Listings Section */}
                <section className="section-padding bg-gray-50">
                    <div className="container-custom">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-3xl md:text-4xl font-bold">Featured Listings</h2>
                            <Link href="/browse" className="text-primary-600 hover:text-primary-700 font-medium">
                                View All →
                            </Link>
                        </div>

                        {loadingFeatured ? (
                            <div className="flex items-center justify-center py-12">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                            </div>
                        ) : featuredListings.length === 0 ? (
                            <div className="text-center py-12">
                                <p className="text-gray-500 mb-4">No listings available yet. Check back soon!</p>
                                <Link href="/auth/register" className="btn btn-primary inline-block">
                                    Be the First to List
                                </Link>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {featuredListings.slice(0, 8).map((listing) => (
                                    <ListingCard key={listing.id} listing={listing} />
                                ))}
                            </div>
                        )}
                    </div>
                </section>

                {/* Promotion CTA */}
                <section className="section-padding bg-gradient-to-r from-accent-500 to-accent-600 text-white">
                    <div className="container-custom text-center">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Boost Your Listings & Reach More Renters!</h2>
                        <p className="text-xl mb-8 text-accent-100">Promote your listing to get more visibility and inquiries.</p>
                        <Link href="/dashboard" className="btn bg-white text-accent-600 hover:bg-accent-50">
                            Promote Your Listing
                        </Link>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="section-padding bg-white">
                    <div className="container-custom">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-primary-600 text-white p-8 rounded-lg">
                                <h3 className="text-2xl font-bold mb-4">Ready to List Your Appliance?</h3>
                                <p className="mb-6">Start earning money from your unused appliances today.</p>
                                <Link href="/auth/register?role=lister" className="btn bg-white text-primary-600 hover:bg-primary-50">
                                    Get Started
                                </Link>
                            </div>
                            <div className="bg-accent-500 text-white p-8 rounded-lg">
                                <h3 className="text-2xl font-bold mb-4">Looking to Rent?</h3>
                                <p className="mb-6">Find the perfect appliance for your needs at great prices.</p>
                                <Link href="/browse" className="btn bg-white text-accent-600 hover:bg-accent-50">
                                    Browse Listings
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
