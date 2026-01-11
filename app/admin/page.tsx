'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { useAuth } from '@/lib/auth/authContext';
import { apiClient } from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';

export default function AdminDashboardPage() {
    const router = useRouter();
    const { user, loading: authLoading } = useAuth();
    const [activeTab, setActiveTab] = useState<'stats' | 'users' | 'listings' | 'promotions'>('stats');
    const [stats, setStats] = useState<any>(null);
    const [users, setUsers] = useState<any[]>([]);
    const [listings, setListings] = useState<any[]>([]);
    const [pendingPromotions, setPendingPromotions] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!authLoading && (!user || user.role !== 'ADMIN')) {
            router.push('/');
        } else if (user && user.role === 'ADMIN') {
            fetchData();
        }
    }, [user, authLoading]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [statsRes, usersRes, listingsRes, promotionsRes] = await Promise.all([
                apiClient.get(API_ENDPOINTS.ADMIN.STATS),
                apiClient.get(API_ENDPOINTS.ADMIN.USERS),
                apiClient.get(`${API_ENDPOINTS.LISTINGS.SEARCH}?is_active=true`),
                apiClient.get(API_ENDPOINTS.ADMIN.PROMOTIONS_PENDING),
            ]);

            if (statsRes.data.success) setStats(statsRes.data.data);
            if (usersRes.data.success) setUsers(usersRes.data.data);
            if (listingsRes.data.success) setListings(listingsRes.data.data);
            if (promotionsRes.data.success) setPendingPromotions(promotionsRes.data.data);
        } catch (error) {
            console.error('Failed to fetch admin data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleApprovePromotion = async (id: string) => {
        if (!confirm('Approve this promotion request?')) return;

        try {
            await apiClient.post(API_ENDPOINTS.ADMIN.PROMOTION_APPROVE(id), {
                notes: 'Approved by admin',
            });
            alert('Promotion approved successfully');
            fetchData();
        } catch (error) {
            alert('Failed to approve promotion');
        }
    };

    const handleRejectPromotion = async (id: string) => {
        const notes = prompt('Reason for rejection (optional):');
        if (notes === null) return;

        try {
            await apiClient.post(API_ENDPOINTS.ADMIN.PROMOTION_REJECT(id), { notes });
            alert('Promotion rejected');
            fetchData();
        } catch (error) {
            alert('Failed to reject promotion');
        }
    };

    const handleDisableUser = async (id: string) => {
        if (!confirm('Disable this user?')) return;

        try {
            await apiClient.post(API_ENDPOINTS.ADMIN.USER_SUSPEND(id));
            alert('User disabled');
            fetchData();
        } catch (error) {
            alert('Failed to disable user');
        }
    };

    if (authLoading || !user || user.role !== 'ADMIN') {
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
                {/* Page Header */}
                <div className="bg-primary-800 text-white">
                    <div className="container-custom py-8">
                        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
                        <p className="text-primary-200">Platform management and oversight</p>
                    </div>
                </div>

                <div className="container-custom py-8">
                    {/* Tabs */}
                    <div className="bg-white rounded-lg shadow-sm mb-6">
                        <div className="border-b">
                            <div className="flex overflow-x-auto">
                                <button
                                    onClick={() => setActiveTab('stats')}
                                    className={`px-6 py-4 font-medium border-b-2 whitespace-nowrap ${activeTab === 'stats'
                                            ? 'border-primary-600 text-primary-600'
                                            : 'border-transparent text-gray-600 hover:text-gray-900'
                                        }`}
                                >
                                    Statistics
                                </button>
                                <button
                                    onClick={() => setActiveTab('users')}
                                    className={`px-6 py-4 font-medium border-b-2 whitespace-nowrap ${activeTab === 'users'
                                            ? 'border-primary-600 text-primary-600'
                                            : 'border-transparent text-gray-600 hover:text-gray-900'
                                        }`}
                                >
                                    Users ({users.length})
                                </button>
                                <button
                                    onClick={() => setActiveTab('listings')}
                                    className={`px-6 py-4 font-medium border-b-2 whitespace-nowrap ${activeTab === 'listings'
                                            ? 'border-primary-600 text-primary-600'
                                            : 'border-transparent text-gray-600 hover:text-gray-900'
                                        }`}
                                >
                                    Listings ({listings.length})
                                </button>
                                <button
                                    onClick={() => setActiveTab('promotions')}
                                    className={`px-6 py-4 font-medium border-b-2 whitespace-nowrap ${activeTab === 'promotions'
                                            ? 'border-primary-600 text-primary-600'
                                            : 'border-transparent text-gray-600 hover:text-gray-900'
                                        }`}
                                >
                                    Promotions ({pendingPromotions.length})
                                </button>
                            </div>
                        </div>

                        <div className="p-6">
                            {loading ? (
                                <div className="flex items-center justify-center py-12">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                                </div>
                            ) : (
                                <>
                                    {/* Statistics Tab */}
                                    {activeTab === 'stats' && stats && (
                                        <div>
                                            <h2 className="text-2xl font-bold mb-6">Platform Statistics</h2>
                                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white">
                                                    <h3 className="text-sm font-medium mb-2 opacity-90">Total Users</h3>
                                                    <p className="text-4xl font-bold">{stats.totalUsers}</p>
                                                </div>
                                                <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white">
                                                    <h3 className="text-sm font-medium mb-2 opacity-90">Total Listings</h3>
                                                    <p className="text-4xl font-bold">{stats.totalListings}</p>
                                                </div>
                                                <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white">
                                                    <h3 className="text-sm font-medium mb-2 opacity-90">Active Listings</h3>
                                                    <p className="text-4xl font-bold">{stats.activeListings}</p>
                                                </div>
                                                <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-6 text-white">
                                                    <h3 className="text-sm font-medium mb-2 opacity-90">Sponsored</h3>
                                                    <p className="text-4xl font-bold">{stats.sponsoredListings}</p>
                                                </div>
                                                <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg p-6 text-white">
                                                    <h3 className="text-sm font-medium mb-2 opacity-90">Pending Promotions</h3>
                                                    <p className="text-4xl font-bold">{stats.pendingPromotions}</p>
                                                </div>
                                                <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg p-6 text-white">
                                                    <h3 className="text-sm font-medium mb-2 opacity-90">Total Revenue</h3>
                                                    <p className="text-4xl font-bold">${stats.totalRevenue}</p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Users Tab */}
                                    {activeTab === 'users' && (
                                        <div>
                                            <h2 className="text-2xl font-bold mb-6">User Management</h2>
                                            <div className="overflow-x-auto">
                                                <table className="min-w-full divide-y divide-gray-200">
                                                    <thead className="bg-gray-50">
                                                        <tr>
                                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Joined</th>
                                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="bg-white divide-y divide-gray-200">
                                                        {users.map((user) => (
                                                            <tr key={user.id}>
                                                                <td className="px-6 py-4 whitespace-nowrap">
                                                                    <div className="font-medium text-gray-900">
                                                                        {user.first_name} {user.last_name}
                                                                    </div>
                                                                </td>
                                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                                                    {user.email}
                                                                </td>
                                                                <td className="px-6 py-4 whitespace-nowrap">
                                                                    <span className={`badge text-xs ${user.role === 'ADMIN' ? 'badge-error' : 'badge-info'
                                                                        }`}>
                                                                        {user.role}
                                                                    </span>
                                                                </td>
                                                                <td className="px-6 py-4 whitespace-nowrap">
                                                                    <span className={`badge text-xs ${user.is_active ? 'badge-success' : 'bg-gray-200 text-gray-700'
                                                                        }`}>
                                                                        {user.is_active ? 'Active' : 'Disabled'}
                                                                    </span>
                                                                </td>
                                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                                                    {new Date(user.created_at).toLocaleDateString()}
                                                                </td>
                                                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                                    {user.role !== 'ADMIN' && user.is_active && (
                                                                        <button
                                                                            onClick={() => handleDisableUser(user.id)}
                                                                            className="text-red-600 hover:text-red-700"
                                                                        >
                                                                            Disable
                                                                        </button>
                                                                    )}
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    )}

                                    {/* Listings Tab */}
                                    {activeTab === 'listings' && (
                                        <div>
                                            <h2 className="text-2xl font-bold mb-6">All Listings</h2>
                                            <div className="space-y-4">
                                                {listings.map((listing) => (
                                                    <div key={listing.id} className="border rounded-lg p-4">
                                                        <div className="flex justify-between items-start">
                                                            <div>
                                                                <h3 className="font-semibold text-lg mb-1">{listing.title}</h3>
                                                                <p className="text-sm text-gray-600 mb-2">
                                                                    By: {listing.lister_name} · ${listing.daily_rate}/day
                                                                </p>
                                                                <div className="flex gap-2">
                                                                    <span className={`badge text-xs ${listing.is_active ? 'badge-success' : 'bg-gray-200 text-gray-700'
                                                                        }`}>
                                                                        {listing.is_active ? 'Active' : 'Inactive'}
                                                                    </span>
                                                                    {listing.is_sponsored && (
                                                                        <span className="badge badge-sponsored text-xs">Sponsored</span>
                                                                    )}
                                                                    <span className="badge badge-info text-xs">{listing.category}</span>
                                                                </div>
                                                            </div>
                                                            <a
                                                                href={`/listing/${listing.id}`}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="btn btn-outline text-sm"
                                                            >
                                                                View
                                                            </a>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Promotions Tab */}
                                    {activeTab === 'promotions' && (
                                        <div>
                                            <h2 className="text-2xl font-bold mb-6">Pending Promotions</h2>
                                            {pendingPromotions.length === 0 ? (
                                                <div className="text-center py-12">
                                                    <p className="text-gray-600">No pending promotion requests</p>
                                                </div>
                                            ) : (
                                                <div className="space-y-4">
                                                    {pendingPromotions.map((request) => (
                                                        <div key={request.id} className="border rounded-lg p-6">
                                                            <div className="mb-4">
                                                                <h3 className="font-semibold text-lg mb-1">
                                                                    {request.listing_title}
                                                                </h3>
                                                                <p className="text-sm text-gray-600">
                                                                    Requested by: {request.requester_name}
                                                                </p>
                                                            </div>

                                                            <div className="grid grid-cols-3 gap-4 mb-4">
                                                                <div>
                                                                    <p className="text-sm text-gray-600">Duration</p>
                                                                    <p className="font-semibold">{request.duration_days} days</p>
                                                                </div>
                                                                <div>
                                                                    <p className="text-sm text-gray-600">Amount</p>
                                                                    <p className="font-semibold">${request.amount}</p>
                                                                </div>
                                                                <div>
                                                                    <p className="text-sm text-gray-600">Requested</p>
                                                                    <p className="font-semibold">
                                                                        {new Date(request.created_at).toLocaleDateString()}
                                                                    </p>
                                                                </div>
                                                            </div>

                                                            <div className="flex gap-2">
                                                                <button
                                                                    onClick={() => handleApprovePromotion(request.id)}
                                                                    className="btn bg-green-600 text-white hover:bg-green-700"
                                                                >
                                                                    Approve
                                                                </button>
                                                                <button
                                                                    onClick={() => handleRejectPromotion(request.id)}
                                                                    className="btn bg-red-600 text-white hover:bg-red-700"
                                                                >
                                                                    Reject
                                                                </button>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    )}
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
