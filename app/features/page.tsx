const selfCustodyPoints = [
    'On-Chain & Lightening (Test Mode only): Faster, low-fee transactions.',
    'Supported Mode (Test Mode only): Relay-assisted, balancing convenience and security.',
];

const collectiblePoints = [
    'Send & Receive: Seamlessly manage unique digital assets.',
    'User-Friendly: Easy creation and management tools.',
];

const transactionsPoints = [
    'Real-time transaction tracking',
    'Instant notifications for failed transactions',
    'Flexible transfers over the Bitcoin network',
];

const secureAssetPoints = [
    'Wallet Backup: Safeguards your wallet and recovery seed.',
    'RGB Asset Backup: Ensures full recovery of issued assets.',
];

const recoveryPoints = [
    'Wallet/Seed Recovery: Restore your wallet using your seed phrase for access to funds and data.',
    'Asset Recovery: Recover RGB assets via relay backups or manually import local backup files.',
];

const languagePoints = [
    'Multi-Language Interface: Accessible for users worldwide with support for multiple languages.',
    'Multiple Currencies: Manage Bitcoin and RGB assets effortlessly in your preferred currency.',
    'User-Friendly Experience: Intuitive design tailored for diverse markets and regions.',
];

const registryPoints = [
    'Proof of Ownership: Publicly link your asset to your identity.',
    'Discoverability: Make your asset visible across the Bitcoin Tribe ecosystem.',
    'One-Time Fee: A small one-time fee of 3,000 sats applies for listing.',
];

const verificationPoints = [
    'Twitter (X) Verification - Prove autenticity by linking your X profile.',
    'Domain Verification - Establish trust by verifying your website via DNS.',
    'Send & Receive: Seamlessly manage unique digital assets.',
];

const FeaturesPage = () => {
    return (
        <div className="features-page">
            <section className="features-hero">
                <div className="container features-hero__inner">
                    <h1>Bitcoin Tribe - Key Features.</h1>
                </div>
            </section>

            <section className="features-stack">
                <div className="container features-stack__inner">
                    <article className="features-card card-surface">
                        <div className="features-card__content">
                            <h2>Self-Custody By Default</h2>
                            <p>
                                Tribe RGB offers self-custody as the default setting, with the On-Chain wallet as the
                                primary mode for secure Bitcoin and RGB asset management.
                            </p>
                            <ul className="check-list">
                                {selfCustodyPoints.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="features-card__media features-card__media--wide">
                            <img src="/assets/home/self-custody.png" alt="Bitcoin Tribe self-custody screens" />
                        </div>
                    </article>

                    <article className="features-card features-card--reverse card-surface">
                        <div className="features-card__content">
                            <h2>RGB Coin & Collectible</h2>
                            <p>
                                Create Your Own RGB Coins & Collectibles! Bitcoin Tribe lets you issue custom assets
                                with full control over properties, supply, and transfer rules.
                            </p>
                            <ul className="check-list">
                                {collectiblePoints.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="features-card__media features-card__media--wide">
                            <img src="/assets/features/rgb-coin-collectible.png" alt="RGB coin and collectible screens" />
                        </div>
                    </article>

                    <article className="features-card features-card--reverse card-surface card-surface--glow">
                        <div className="features-card__content">
                            <h2>Seamless Asset Transactions</h2>
                            <p>
                                Manage your assets effortlessly with Bitcoin Tribe. Enjoy real-time tracking, instant
                                transaction updates, and seamless transfers on the Bitcoin network - all with an
                                intuitive interface.
                            </p>
                            <ul className="check-list">
                                {transactionsPoints.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="features-card__media features-card__media--phone">
                            <img src="/assets/features/seamless-transactions.png" alt="Seamless asset transaction screen" />
                        </div>
                    </article>

                    <article className="features-card card-surface card-surface--soft">
                        <div className="features-card__content">
                            <h2>Secure Your Digital Assets</h2>
                            <p>Protect your wallet and assets with Bitcoin Tribe's dual backup solutions:</p>
                            <ul className="check-list">
                                {secureAssetPoints.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                            <p>Stay protected with Bitcoin Tribe's comprehensive security features.</p>
                        </div>
                        <div className="features-card__media features-card__media--phone">
                            <img src="/assets/features/secure-assets.png" alt="Secure digital assets backup screen" />
                        </div>
                    </article>

                    <article className="features-card features-card--reverse card-surface card-surface--soft">
                        <div className="features-card__content">
                            <h2>Recovery</h2>
                            <p>Bitcoin Tribe ensures easy and secure wallet and asset recovery:</p>
                            <ul className="check-list">
                                {recoveryPoints.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                            <p>This dual recovery system safeguards against permanent loss.</p>
                        </div>
                        <div className="features-card__media features-card__media--phone">
                            <img src="/assets/features/recovery.png" alt="Recovery flow screen" />
                        </div>
                    </article>

                    <article className="features-card card-surface">
                        <div className="features-card__content">
                            <h2>Multi-Language and Currency Support</h2>
                            <ul className="check-list">
                                {languagePoints.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="features-card__media features-card__media--phone">
                            <img src="/assets/features/multi-language.png" alt="Multi-language and currency support screen" />
                        </div>
                    </article>

                    <article className="features-card features-card--reverse card-surface">
                        <div className="features-card__content">
                            <h2>Registry</h2>
                            <p>
                                Registering your asset adds it to the official Bitcoin Tribe registry - proving it's
                                genuine, owned by you, and publicly discoverable.
                            </p>
                            <ul className="check-list">
                                {registryPoints.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                            <p>
                                You can skip this step and still share your asset, but registration enhances trust and
                                visibility.
                            </p>
                        </div>
                        <div className="features-card__media features-card__media--phone-small">
                            <img src="/assets/features/registry.png" alt="Registry screen" />
                        </div>
                    </article>

                    <article className="features-card card-surface">
                        <div className="features-card__content">
                            <h2>Issuer Verification and Domain verification</h2>
                            <p>Create Your Own RGB Coins & Collectibles!</p>
                            <p>
                                Bitcoin Tribe lets you issue custom assets with full control over properties, supply,
                                and transfer rules.
                            </p>
                            <p><strong>Verify your identity as an issuer using two trusted methods:</strong></p>
                            <ul className="check-list">
                                {verificationPoints.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="features-card__media features-card__media--wide">
                            <img src="/assets/features/issuer-verification.png" alt="Issuer verification illustration" />
                        </div>
                    </article>
                </div>
            </section>
        </div>
    );
};

export default FeaturesPage;