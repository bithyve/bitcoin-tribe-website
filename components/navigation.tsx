import React from 'react';
import Link from 'next/link';

const Navigation: React.FC = () => {
    return (
        <nav>
            <ul>
                <li>
                    <Link href="/">Home</Link>
                </li>
                <li>
                    <Link href="/blog">Blog</Link>
                </li>
                <li>
                    <Link href="/features">Features</Link>
                </li>
                <li>
                    <Link href="/contact">Contact</Link>
                </li>
                <li>
                    <Link href="/registry">Registry</Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navigation;