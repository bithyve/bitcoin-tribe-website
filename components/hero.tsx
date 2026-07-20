import React from 'react';

const Hero: React.FC = () => {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1>Welcome to Bitcoin Tribe</h1>
                <p>Your journey into the world of Bitcoin starts here.</p>
                <a href="/get-started" className="btn">Get Started</a>
            </div>
        </section>
    );
};

export default Hero;