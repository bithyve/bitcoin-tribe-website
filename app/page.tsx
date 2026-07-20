import HeroCarousel from '../components/hero-carousel';

const releaseHighlights = [
    'Mainnet-ready with core protocol upgrades',
    'Precision support added for sending exact asset amounts',
    'Community (Powered by HolePunch) with Peer-to-Peer Messaging',
    'Improved UI elements, content, and overall visual consistency across the app',
];

const custodyPoints = [
    'Tribe RGB offers self-custody as the default setting, with the On-Chain wallet as the primary mode for secure Bitcoin and RGB asset management.',
    'On-Chain & Lightning (Test Mode only): Faster, low-fee transactions.',
    'Supported Mode (Test Mode only): Relay-assisted, balancing convenience and security.',
];

const transactionPoints = [
    'Real-time transaction tracking',
    'Instant notifications for failed transactions',
    'Flexible transfers over the Bitcoin network',
];

const recoveryPoints = [
    'Wallet/Seed Recovery: Restore your wallet using your seed phrase for access to funds and data.',
    'Asset Recovery: Recover RGB assets via relay backups or manually import local backup files.',
];

const supportPoints = [
    'Multi-Language Interface: Accessible for users worldwide with support for multiple languages.',
    'Multiple Currencies: Manage Bitcoin and RGB assets effortlessly in your preferred currency.',
    'User-Friendly Experience: Intuitive design tailored for diverse markets and regions.',
];

const HomePage = () => {
    return (
        <div className="home-page">
            <section className="hero-section">
                <div className="hero-section__backdrop" aria-hidden="true" />
                <div className="container">
                    <HeroCarousel />
                </div>
            </section>

            <section className="updates-section section-space">
                <div className="container updates-section__inner card-surface">
                    <div className="updates-section__visual">
                        <img
                            src="/assets/home/updates-v050.png"
                            alt="Bitcoin Tribe version 0.5.0 update graphic"
                        />
                    </div>
                    <div className="updates-section__copy">
                        <p className="section-kicker">Latest release</p>
                        <h2>What&apos;s New in Bitcoin Tribe - Version 0.5.0</h2>
                        <ul className="feature-grid" aria-label="Release highlights">
                            {releaseHighlights.map((item) => (
                                <li key={item} className="feature-card">
                                    <span className="feature-card__icon" aria-hidden="true">•</span>
                                    <span className="feature-card__text">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="feature-section section-space">
                <div className="container split-layout split-layout--reverse">
                    <div className="feature-section__visual card-surface card-surface--glow">
                        <img
                            src="/assets/home/self-custody.png"
                            alt="Bitcoin Tribe self-custody interface"
                        />
                    </div>
                    <div className="feature-section__copy">
                        <p className="section-kicker">Self-custody by default</p>
                        <h2>Own your wallet, keep your assets in your hands.</h2>
                        <p className="section-lead">Tribe RGB is designed for secure on-chain ownership first.</p>
                        <ul className="check-list">
                            {custodyPoints.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="feature-section section-space">
                <div className="container split-layout">
                    <div className="feature-section__visual feature-section__visual--phone card-surface card-surface--glow">
                        <img
                            src="/assets/home/seamless-transactions.png"
                            alt="Bitcoin Tribe seamless asset transaction screen"
                        />
                    </div>
                    <div className="feature-section__copy">
                        <p className="section-kicker">Seamless asset transactions</p>
                        <h2>Move assets with clarity and real-time feedback.</h2>
                        <p className="section-lead">
                            Manage your assets effortlessly with Bitcoin Tribe. Enjoy real-time tracking, instant
                            transaction updates, and seamless transfers on the Bitcoin network - all with an intuitive
                            interface.
                        </p>
                        <ul className="check-list">
                            {transactionPoints.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="feature-section section-space">
                <div className="container split-layout split-layout--reverse">
                    <div className="feature-section__visual feature-section__visual--phone card-surface card-surface--soft">
                        <img
                            src="/assets/home/recovery.png"
                            alt="Bitcoin Tribe recovery and backup screen"
                        />
                    </div>
                    <div className="feature-section__copy">
                        <p className="section-kicker">Recovery</p>
                        <h2>Recovery paths built for real-world failures.</h2>
                        <p className="section-lead">Tribe RGB ensures easy and secure wallet and asset recovery.</p>
                        <ul className="check-list">
                            {recoveryPoints.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                        <p className="section-note">This dual recovery system safeguards against permanent loss.</p>
                    </div>
                </div>
            </section>

            <section className="support-section section-space">
                <div className="container support-section__inner card-surface">
                    <div className="support-section__copy">
                        <p className="section-kicker">Global support</p>
                        <h2>Multi-language and currency support</h2>
                        <ul className="support-list">
                            {supportPoints.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="support-section__badge">
                        <img
                            src="/assets/home/support.png"
                            alt="Bitcoin Tribe multi-language support illustration"
                        />
                    </div>
                </div>
            </section>

            <footer className="site-footer">
                <div className="container site-footer__inner">
                    <p>© 2025. BITHYVE UK LTD. All Right Reserved.</p>
                    <nav className="site-footer__nav" aria-label="Footer">
                        <a href="https://github.com/bithyve/bitcoin-tribe" target="_blank" rel="noreferrer">Github</a>
                        <a href="https://rgb.info/" target="_blank" rel="noreferrer">Rgb.info</a>
                        <a href="https://bitcointribe.app/privacy-policy/" target="_blank" rel="noreferrer">Privacy Policy</a>
                        <a href="https://bitcointribe.app/terms-and-conditions/" target="_blank" rel="noreferrer">Terms and Conditions</a>
                    </nav>
                </div>
            </footer>
        </div>
    );
};

export default HomePage;