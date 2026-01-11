import type { Metadata } from 'next';
import { AuthProvider } from '@/lib/auth/authContext';
import './globals.css';

export const metadata: Metadata = {
    title: 'Donezi - Rent, List, Earn!',
    description: 'Rent out your appliances, or find the perfect device to rent. The marketplace for appliance rentals.',
    keywords: ['appliance rental', 'rent appliances', 'washing machine rental', 'refrigerator rental'],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                <AuthProvider>
                    {children}
                </AuthProvider>
            </body>
        </html>
    );
}
