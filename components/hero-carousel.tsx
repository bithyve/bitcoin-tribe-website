"use client";

import { useEffect, useState } from 'react';

type HeroSlide = {
    id: string;
    desktopSrc: string;
    mobileSrc: string;
    alt: string;
    eyebrow?: string;
    ctas?: Array<{
        href: string;
        imageSrc: string;
        label: string;
    }>;
};

const heroSlides: HeroSlide[] = [
    {
        id: 'coming-soon',
        desktopSrc: '/assets/home/hero-coming-soon.png',
        mobileSrc: '/assets/home/recovery.png',
        alt: 'Bitcoin Tribe app download hero banner',
        eyebrow: 'Download the app and explore more!',
        ctas: [
            {
                href: 'https://play.google.com/store/apps/details?id=com.bithyve.tribe&hl=en_IN',
                imageSrc: '/assets/home/google-play.png',
                label: 'Get it on Google Play',
            },
            {
                href: 'https://apps.apple.com/in/app/tribe-rgb/id6667112050',
                imageSrc: '/assets/home/app-store.png',
                label: 'Download on the App Store',
            },
            {
                href: 'https://github.com/bithyve/bitcoin-tribe/releases',
                imageSrc: '/assets/home/github-releases.png',
                label: 'View releases on GitHub',
            },
        ],
    },
    {
        id: 'announcement',
        desktopSrc: '/assets/home/hero-announcement.png',
        mobileSrc: '/assets/home/hero-announcement-mobile.png',
        alt: 'Bitcoin Tribe announcement banner',
    },
];

const AUTO_ADVANCE_MS = 5000;

const HeroCarousel = () => {
    const [activeSlide, setActiveSlide] = useState(0);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setActiveSlide((currentSlide) => (currentSlide + 1) % heroSlides.length);
        }, AUTO_ADVANCE_MS);

        return () => window.clearInterval(timer);
    }, []);

    return (
        <div className="hero-carousel" aria-label="Bitcoin Tribe hero banner carousel">
            <div className="hero-carousel__viewport">
                {heroSlides.map((slide, index) => {
                    const isActive = index === activeSlide;

                    return (
                        <article
                            key={slide.id}
                            className={isActive ? 'hero-carousel__slide hero-carousel__slide--active' : 'hero-carousel__slide'}
                            aria-hidden={!isActive}
                        >
                            <picture>
                                <source media="(max-width: 720px)" srcSet={slide.mobileSrc} />
                                <img className="hero-carousel__image" src={slide.desktopSrc} alt={slide.alt} />
                            </picture>

                            {slide.eyebrow && slide.ctas ? (
                                <div className="hero-carousel__overlay">
                                    <p className="hero-carousel__eyebrow">{slide.eyebrow}</p>
                                    <div className="hero-carousel__cta-row" aria-label="Hero actions">
                                        {slide.ctas.map((cta) => (
                                            <a key={cta.href} href={cta.href} target="_blank" rel="noreferrer noopener">
                                                <img src={cta.imageSrc} alt={cta.label} />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            ) : null}
                        </article>
                    );
                })}
            </div>

            <div className="hero-carousel__dots" aria-label="Hero slide navigation">
                {heroSlides.map((slide, index) => (
                    <button
                        key={slide.id}
                        type="button"
                        className={index === activeSlide ? 'hero-carousel__dot hero-carousel__dot--active' : 'hero-carousel__dot'}
                        onClick={() => setActiveSlide(index)}
                        aria-label={`Show slide ${index + 1}`}
                        aria-pressed={index === activeSlide}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroCarousel;