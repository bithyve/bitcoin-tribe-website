"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navigationItems = [
    { href: '/', label: 'Home' },
    { href: '/features', label: 'Features' },
    { href: '/contact', label: 'Contact' },
    { href: '/blog', label: 'Blog' },
    { href: '/registry', label: 'Registry' },
];

const Header = () => {
    const pathname = usePathname();

    return (
        <header className="site-header">
            <div className="container site-header__inner">
                <Link href="/" className="brand" aria-label="Bitcoin Tribe home">
                    <span className="brand__mark" aria-hidden="true">
                        <span className="brand__mark-b">B</span>
                    </span>
                    <span className="brand__text">Bitcoin Tribe</span>
                </Link>
                <nav className="site-nav" aria-label="Primary">
                    {navigationItems.map((item) => {
                        const isActive = pathname === item.href;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={isActive ? 'site-nav__link site-nav__link--active' : 'site-nav__link'}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </header>
    );
};

export default Header;