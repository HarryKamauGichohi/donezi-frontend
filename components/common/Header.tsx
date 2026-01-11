'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useAuth } from '@/lib/auth/authContext';

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { user, logout } = useAuth();

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="container-custom">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <Image
                            src="/images/donezi-logo.png"
                            alt="Donezi"
                            width={180}
                            height={60}
                            className="h-14 w-auto"
                            style={{ width: 'auto' }}
                            priority
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link href="/browse" className="text-gray-700 hover:text-primary-600 font-medium">
                            Browse Listings
                        </Link>
                        <Link href="/how-it-works" className="text-gray-700 hover:text-primary-600 font-medium">
                            How It Works
                        </Link>
                        <Link href="/about" className="text-gray-700 hover:text-primary-600 font-medium">
                            About
                        </Link>
                    </nav>

                    {/* Auth Icons/Profile */}
                    <div className="hidden md:flex items-center space-x-6">
                        {user ? (
                            <div className="flex items-center space-x-4">
                                <Link href="/dashboard" className="flex flex-col items-center text-gray-700 hover:text-primary-600 group transition-colors">
                                    <div className="p-1 rounded-full bg-gray-100 group-hover:bg-primary-50">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </div>
                                    <span className="text-[10px] mt-1 font-medium">{user.firstName}</span>
                                </Link>

                                <div className="flex items-center space-x-4">
                                    {user.role === 'ADMIN' && (
                                        <Link href="/admin" className="text-gray-700 hover:text-primary-600 font-medium">
                                            Admin
                                        </Link>
                                    )}
                                    <button onClick={logout} className="text-gray-500 hover:text-red-600 text-sm font-medium">
                                        Logout
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <Link href="/auth/login" className="flex flex-col items-center text-gray-700 hover:text-primary-600 group transition-colors">
                                <div className="p-1 rounded-full bg-gray-100 group-hover:bg-primary-50">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                            </Link>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 text-gray-700"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {mobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden py-4 border-t">
                        <nav className="flex flex-col space-y-4">
                            <Link href="/browse" className="text-gray-700 hover:text-primary-600 font-medium">
                                Browse Listings
                            </Link>
                            <Link href="/how-it-works" className="text-gray-700 hover:text-primary-600 font-medium">
                                How It Works
                            </Link>
                            <Link href="/about" className="text-gray-700 hover:text-primary-600 font-medium">
                                About
                            </Link>
                            {user ? (
                                <div className="pt-4 border-t">
                                    <div className="flex items-center space-x-3 mb-4">
                                        <div className="p-2 rounded-full bg-gray-100">
                                            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-800">{user.firstName} {user.lastName}</p>
                                            <p className="text-xs text-gray-500">{user.email}</p>
                                        </div>
                                    </div>
                                    <nav className="flex flex-col space-y-2">
                                        <Link href="/dashboard" className="text-gray-700 hover:text-primary-600 font-medium py-2">
                                            Dashboard
                                        </Link>
                                        {user.role === 'ADMIN' && (
                                            <Link href="/admin" className="text-gray-700 hover:text-primary-600 font-medium py-2">
                                                Admin Panel
                                            </Link>
                                        )}
                                        <button onClick={logout} className="w-full text-left text-red-600 font-medium py-2">
                                            Logout
                                        </button>
                                    </nav>
                                </div>
                            ) : (
                                <div className="pt-4 border-t space-y-4">
                                    <Link href="/auth/login" className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 font-medium">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                        <span>Login</span>
                                    </Link>
                                    <Link href="/auth/register" className="btn btn-primary w-full block text-center">
                                        Sign Up
                                    </Link>
                                </div>
                            )}
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
}
