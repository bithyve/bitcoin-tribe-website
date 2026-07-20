import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import Header from '../components/header';

export const metadata: Metadata = {
    title: 'Bitcoin Tribe',
    description: 'Bitcoin Tribe community website.',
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