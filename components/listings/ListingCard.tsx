'use client';

import Link from 'next/link';
import { getMediaUrl } from '@/lib/api/client';

interface ListingCardProps {
    listing: {
        id: string;
        title: string;
        daily_rate: number;
        location: {
            city: string;
            state: string;
        };
        category: string;
        condition: string;
        is_sponsored: boolean;
        media_urls?: Array<{ type: string; url: string }>;
    };
}

export default function ListingCard({ listing }: ListingCardProps) {
    const imageUrl = getMediaUrl(listing.media_urls && listing.media_urls.length > 0
        ? listing.media_urls[0].url
        : null);

    return (
        <Link href={`/listing/${listing.id}`}>
            <div className="card card-hover relative">
                {/* Sponsored Badge */}
                {listing.is_sponsored && (
                    <div className="absolute top-3 right-3 z-10">
                        <span className="badge badge-sponsored text-xs px-3 py-1">
                            ⭐ Sponsored
                        </span>
                    </div>
                )}

                {/* Image */}
                <div className="aspect-[4/3] bg-gray-200 relative overflow-hidden">
                    <img
                        src={imageUrl}
                        alt={listing.title}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Content */}
                <div className="p-4">
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2 text-gray-900">
                        {listing.title}
                    </h3>

                    <div className="flex items-center justify-between mb-3">
                        <div className="text-2xl font-bold text-accent-600">
                            ${listing.daily_rate}
                            <span className="text-sm font-normal text-gray-500">/day</span>
                        </div>
                    </div>

                    <div className="flex items-center text-sm text-gray-600 mb-2">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {listing.location.city}, {listing.location.state}
                    </div>

                    <div className="flex gap-2">
                        <span className="badge badge-info text-xs">
                            {listing.category}
                        </span>
                        <span className="badge text-xs bg-gray-100 text-gray-700">
                            {listing.condition}
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
}
