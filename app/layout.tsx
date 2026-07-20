import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import Header from '../components/header';

export const metadata: Metadata = {
    title: 'Bitcoin Tribe',
    description: 'Bitcoin Tribe community website.',
    icons: {
        icon: '/assets/brand/favicon.png',
        shortcut: '/assets/brand/favicon.png',
        apple: '/assets/brand/favicon.png',
    },
};

type RootLayoutProps = {
    children: ReactNode;
};

const RootLayout = ({ children }: RootLayoutProps) => {
    return (
        <html lang="en">
            <body>
                <Header />
                <main>{children}</main>
            </body>
        </html>
    );
};

export default RootLayout;