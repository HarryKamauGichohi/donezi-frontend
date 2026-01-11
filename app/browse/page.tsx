'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import ListingCard from '@/components/listings/ListingCard';
import { apiClient } from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';

const CATEGORIES = [
    'ALL',
    'KITCHEN',
    'LAUNDRY',
    'COOLING',
    'HEATING',
    'OUTDOOR',
    'CLEANING',
    'OTHER',
];

export default function BrowsePage() {
    const [listings, setListings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        category: '',
        city: '',
        appliance_name: '',
        min_price: '',
        max_price: '',
    });

    useEffect(() => {
        fetchListings();
    }, [filters]);

    const fetchListings = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (filters.category && filters.category !== 'ALL') params.append('category', filters.category);
            if (filters.city) params.append('city', filters.city);
            if (filters.appliance_name) params.append('appliance_name', filters.appliance_name);
            if (filters.min_price) params.append('min_price', filters.min_price);
            if (filters.max_price) params.append('max_price', filters.max_price);

            const response = await apiClient.get(
                `${API_ENDPOINTS.LISTINGS.SEARCH}?${params.toString()}`
            );

            if (response.data.success) {
                setListings(response.data.data);
            }
        } catch (error) {
            console.error('Failed to fetch listings:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 bg-gray-50">
                {/* Page Header */}
                <div className="bg-white border-b">
                    <div className="container-custom py-8">
                        <h1 className="text-3xl md:text-4xl font-bold text-primary-800 mb-2">
                            Browse Appliances
                        </h1>
                        <p className="text-gray-600">
                            Find the perfect appliance for your needs
                        </p>
                    </div>
                </div>

                <div className="container-custom py-8">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        {/* Filters Sidebar */}
                        <aside className="lg:col-span-1">
                            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
                                <h2 className="font-semibold text-lg mb-4">Filters</h2>

                                {/* Search */}
                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Search
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Appliance name..."
                                        className="input"
                                        value={filters.appliance_name}
                                        onChange={(e) => setFilters({ ...filters, appliance_name: e.target.value })}
                                    />
                                </div>

                                {/* Category */}
                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Category
                                    </label>
                                    <select
                                        className="input"
                                        value={filters.category}
                                        onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                                    >
                                        {CATEGORIES.map((cat) => (
                                            <option key={cat} value={cat === 'ALL' ? '' : cat}>
                                                {cat === 'ALL' ? 'All Categories' : cat.replace('_', ' ')}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* City */}
                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        City
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Enter city..."
                                        className="input"
                                        value={filters.city}
                                        onChange={(e) => setFilters({ ...filters, city: e.target.value })}
                                    />
                                </div>

                                {/* Price Range */}
                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Price Range (per day)
                                    </label>
                                    <div className="grid grid-cols-2 gap-2">
                                        <input
                                            type="number"
                                            placeholder="Min"
                                            className="input"
                                            value={filters.min_price}
                                            onChange={(e) => setFilters({ ...filters, min_price: e.target.value })}
                                        />
                                        <input
                                            type="number"
                                            placeholder="Max"
                                            className="input"
                                            value={filters.max_price}
                                            onChange={(e) => setFilters({ ...filters, max_price: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <button
                                    onClick={() => setFilters({
                                        category: '',
                                        city: '',
                                        appliance_name: '',
                                        min_price: '',
                                        max_price: '',
                                    })}
                                    className="btn btn-outline w-full"
                                >
                                    Clear Filters
                                </button>
                            </div>
                        </aside>

                        {/* Listings Grid */}
                        <div className="lg:col-span-3">
                            {loading ? (
                                <div className="flex items-center justify-center py-12">
                                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                                </div>
                            ) : listings.length === 0 ? (
                                <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                                    <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                                    </svg>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                        No listings found
                                    </h3>
                                    <p className="text-gray-600 mb-4">
                                        Try adjusting your filters or search terms
                                    </p>
                                </div>
                            ) : (
                                <>
                                    <div className="mb-4 text-gray-600">
                                        {listings.length} listing{listings.length !== 1 ? 's' : ''} found
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                                        {listings.map((listing) => (
                                            <ListingCard key={listing.id} listing={listing} />
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
