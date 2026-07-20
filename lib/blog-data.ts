export type BlogSection = {
    heading?: string;
    paragraphs?: string[];
    bullets?: string[];
};

export type BlogPost = {
    slug: string;
    title: string;
    excerpt: string;
    imageSrc: string;
    imageAlt: string;
    intro?: string;
    sections: BlogSection[];
};

export const blogPosts: BlogPost[] = [
    {
        slug: 'rgb-protocol-on-bitcoin-is-live-on-mainnet-core-concepts-updated',
        title: 'RGB Protocol on Bitcoin Is Live on Mainnet — Core Concepts Updated',
        excerpt:
            'RGB Protocol on Bitcoin — in brief: Launched on Bitcoin mainnet in July 2025 (v0.11.1) — the first production-ready release...',
        imageSrc: '/assets/blog/rgb-mainnet.png',
        imageAlt: 'RGB Protocol on Bitcoin mainnet article cover',
        intro: 'RGB Protocol on Bitcoin — in brief:',
        sections: [
            {
                bullets: [
                    'Launched on Bitcoin mainnet in July 2025 (v0.11.1) — the first production-ready release.',
                    'Uses client-side validation: asset data stays private and off-chain, only a cryptographic commitment goes on Bitcoin.',
                    'Tribe RGB is live on mainnet with full v0.11.1 support.',
                    'Canonical source: rgb.info — documentation: docs.rgb.info.',
                ],
            },
            {
                paragraphs: [
                    'When we published our earlier article on the core concepts of RGB, the protocol was in active development. We were building Tribe to be ready for the moment it hit production. In July 2025, that moment arrived: RGB Protocol on Bitcoin v0.11.1 went live on mainnet, and Tribe launched alongside it.',
                    'The framing changes entirely. RGB is not a relatively new technology in active development anymore. On the contrary, it is now a production-ready protocol, stable and documented, with a full ecosystem built on it, including us. This post updates the core concepts with what is accurate today and corrects one technical error in the original.',
                ],
            },
            {
                heading: 'Client-Side Validation',
                paragraphs: [
                    'At the heart of RGB Protocol on Bitcoin lies client-side validation. Unlike traditional blockchain-based smart contract systems, RGB keeps all contract data off-chain.',
                    'When two parties transfer an RGB asset, they exchange the asset data directly, peer-to-peer. Bitcoin only records a small cryptographic commitment, just a few bytes embedded in a standard Bitcoin transaction, to confirm the transfer happened. The asset data itself stays entirely off-chain, between the parties involved.',
                    'What this means in practice for Tribe users:',
                ],
                bullets: [
                    'Your balances are invisible on-chain. No one scanning the blockchain can see what you hold or who you have sent assets to.',
                    'Bitcoin stays lean. RGB data never lands on-chain. Only a compact cryptographic proof does.',
                    'Instant transfers on Lightning. Tribe can move RGB assets through Lightning channels in milliseconds, at near-zero cost.',
                    'You verify, not the network. Your wallet validates the full ownership history locally.',
                ],
            },
            {
                heading: 'Single-Use Seals',
                paragraphs: [
                    'RGB Protocol on Bitcoin uses single-use seals defined over Bitcoin UTXOs. Each seal represents asset ownership or a contract state. When a transfer occurs, the current seal is closed and a new one is created at the recipient’s UTXO.',
                    'This mechanism prevents double-spending by binding each RGB asset to a specific Bitcoin UTXO. An asset cannot be transferred twice, as long as the underlying Bitcoin transaction is valid.',
                    'In Tribe, every asset in your wallet is locked to a specific Bitcoin UTXO. When you send it, that UTXO is spent, so the seal closes and a new one opens at the recipient’s end.',
                ],
            },
            {
                heading: 'The DAG Structure — A Correction',
                paragraphs: [
                    'Our original article stated: Each new transaction requires confirmation from at least two previous transactions. This part is incorrect and needs to be clarified.',
                    'RGB smart contracts are represented as a Directed Acyclic Graph (DAG) of state transitions, meaning the history of a contract forms a graph with no cycles. Each state transition references the previous state it transitions from.',
                    'RGB Protocol on Bitcoin has no independent consensus layer. It uses Bitcoin’s blockchain for timestamping commitments. Bitcoin’s security is the foundation, not a separate confirmation system.',
                    'The DAG structure in RGB means:',
                ],
                bullets: [
                    'Participants only know the portions of the contract history relevant to them.',
                    'Contract history cannot be rewritten or cycled back.',
                    'The full state history of an asset can be verified locally by the recipient.',
                ],
            },
            {
                heading: 'What Launched with RGB v0.11.1',
                paragraphs: [
                    'In July 2025, RGB Protocol on Bitcoin v0.11.1 reached mainnet. We launched Tribe together with it, with a version that was fully compatible with v0.11.1 from day one.',
                ],
                bullets: [
                    'Tribe RGB — self-custody Bitcoin and RGB asset wallet on iOS and Android, with Lightning support.',
                    'Iris Wallet — mobile wallet with full RGB Lightning support.',
                    'BitMask — browser extension wallet for RGB assets, developed by DIBA.',
                    'KaleidoSwap — decentralized exchange for RGB assets on Lightning.',
                    'LNFI Network — DeFi infrastructure for RGB assets on Lightning.',
                    'Utexo — B2B settlement infrastructure for USDT via RGB and Lightning.',
                    'BiHelix — application framework for issuing assets on Bitcoin via RGB.',
                ],
            },
            {
                heading: 'Tether Is Bringing USDT to RGB',
                paragraphs: [
                    'In August 2025, Tether announced plans to launch USDT on RGB Protocol on Bitcoin. USDT would exist natively on Bitcoin for the first time — validated privately through client-side validation, transferable over Lightning, without sidechains or custodians.',
                    'For Tribe users, the implication is direct: when USDT launches on RGB mainnet, you will be able to hold, send, and receive it natively in Tribe over Lightning, with no bridges, no custodians, and no sidechain.',
                ],
            },
            {
                heading: 'What You Can Hold and Issue with Tribe',
                paragraphs: ['RGB defines multiple asset types through schemas. Tribe supports four of them out of the box:'],
                bullets: [
                    'NIA (Non-Inflatable Asset) — fungible token with a fixed supply set at issuance.',
                    'IFA (Inflatable Fungible Asset) — fungible token with a defined inflation cap.',
                    'CFA (Collectible Fungible Asset) — collectibles with optional metadata per issuance.',
                    'UDA (Unique Digital Asset) — non-fungible, unique, and indivisible.',
                ],
            },
            {
                heading: 'Where to Learn More',
                bullets: [
                    'Official site: rgb.info',
                    'Technical documentation: docs.rgb.info',
                    'Code: github.com/rgb-protocol and github.com/RGB-Tools',
                    'RGB Protocol Association: rgbprotocol.org',
                ],
                paragraphs: [
                    'Tribe RGB is available on iOS and Android. Download it, hold your first RGB asset, and see client-side validation in practice in a way that needs no bridges, no custodians, just Bitcoin.',
                ],
            },
        ],
    },
    {
        slug: 'rgb-transactions-a-deep-dive',
        title: 'RGB Transactions: A deep-dive',
        excerpt:
            'RGB Transactions: A deep-dive. Have you ever wondered how we could enhance Bitcoin’s functionality without compromising its core principles?...',
        imageSrc: '/assets/blog/rgb-transactions.jpeg',
        imageAlt: 'RGB transactions article cover',
        sections: [
            {
                paragraphs: [
                    'Have you ever wondered how we could enhance Bitcoin’s functionality without compromising its core principles?',
                ],
            },
            {
                heading: 'What is RGB?',
                paragraphs: [
                    'RGB is a smart contract system built on top of Bitcoin. It allows for the creation and management of complex digital assets and agreements, all while leveraging Bitcoin’s robust security and decentralization. But how does it work? Let’s break it down.',
                ],
            },
            {
                heading: 'The RGB Transaction Process: A Step-by-Step Guide',
                paragraphs: [
                    '1. Contract Creation: Imagine a company wanting to issue digital shares. With RGB, a smart contract defines the asset and its supply.',
                    '2. Single-Use Seals: RGB binds the newly created shares to a specific Bitcoin UTXO using a single-use seal.',
                    '3. Transfer Initiation: When you transfer shares, your RGB-compatible wallet prepares a Bitcoin transaction and coordinates with an RGB node.',
                    '4. Off-Chain Magic: Instead of bloating the Bitcoin blockchain, RGB prepares the transfer data off-chain.',
                    '5. Commitment on the Blockchain: A cryptographic commitment of the off-chain data is included in the Bitcoin transaction.',
                    '6. Peer-to-Peer Transfer: The actual details of the share transfer are sent directly to the recipient’s RGB wallet.',
                    '7. Verification: The recipient’s wallet verifies the Bitcoin transaction and the integrity of the off-chain data.',
                    '8. Bitcoin Transaction Broadcast: Once verified, the Bitcoin transaction is broadcast to the network.',
                    '9. Finalization: When the Bitcoin transaction is confirmed, the RGB transfer is complete.',
                ],
            },
            {
                heading: 'Why RGB Matters',
                paragraphs: ['RGB transactions bring several key benefits to the table:'],
                bullets: [
                    'Privacy: Only the parties involved know the details of the transfer.',
                    'Scalability: By keeping most data off-chain, RGB prevents blockchain bloat.',
                    'Flexibility: From simple tokens to complex smart contracts, RGB can handle a wide range of digital assets.',
                ],
            },
            {
                heading: 'The Bigger Picture',
                paragraphs: [
                    'RGB represents a significant leap forward in Bitcoin’s evolution. It demonstrates how we can build complex systems on top of Bitcoin without altering its core protocol.',
                    'This approach preserves Bitcoin’s security and decentralization while expanding its utility. As we continue to explore the possibilities of RGB, we’re likely to see innovative applications that push the boundaries of what’s possible on the Bitcoin network.',
                    'The next time you hear about RGB in the context of Bitcoin, you’ll know it’s not about colors — it’s about a whole new spectrum of possibilities for the world’s first cryptocurrency.',
                ],
            },
        ],
    },
    {
        slug: 'core-concepts-of-rgb',
        title: 'Core Concepts of RGB',
        excerpt:
            'Core Concepts of RGB. Client-Side Validation At the heart of RGB lies the concept of client-side validation...',
        imageSrc: '/assets/blog/core-concepts.png',
        imageAlt: 'Core concepts of RGB article cover',
        sections: [
            {
                heading: 'Client-Side Validation',
                paragraphs: [
                    'At the heart of RGB lies the concept of client-side validation. Unlike traditional blockchain-based smart contract systems, RGB keeps all contract data off-chain. This approach offers several advantages:',
                ],
                bullets: [
                    'Improved scalability.',
                    'Enhanced privacy.',
                    'Reduced computational load on the network.',
                ],
            },
            {
                paragraphs: [
                    'In the RGB model, contract participants need only know the relevant parts of the contract state rather than the entire global state. This selective disclosure contributes significantly to the protocol’s privacy features.',
                ],
            },
            {
                heading: 'Single-Use Seals',
                paragraphs: [
                    'RGB employs single-use seals defined over Bitcoin transaction outputs (UTXOs). These seals serve as a crucial security mechanism, allowing verification of the uniqueness of contract states while leveraging Bitcoin’s existing security model. Here’s how they work:',
                ],
                bullets: [
                    'Each seal represents asset ownership or a contract state.',
                    'When a transaction occurs, the current seal is closed and a new one is created.',
                    'This process prevents double-spending and ensures the immutability of asset transfers.',
                ],
            },
            {
                heading: 'Directed Acyclic Graph (DAG) Structure',
                paragraphs: [
                    'RGB smart contracts are represented as a Directed Acyclic Graph (DAG) of state changes. This structure has several important implications:',
                    'A Directed Acyclic Graph (DAG) is a directed graph with no cycles.',
                ],
                bullets: [
                    'Participants only know portions of the graph that are relevant to them.',
                    'Each new transaction requires confirmation from at least two previous transactions.',
                    'The DAG structure contributes to the protocol’s scalability and privacy features.',
                ],
            },
            {
                heading: 'Challenges and Considerations',
                paragraphs: ['While RGB offers numerous advantages, it’s important to consider some challenges:'],
                bullets: [
                    'Adoption Curve: As a relatively new technology, RGB faces the challenge of widespread adoption and integration.',
                    'Complexity: The off-chain nature of RGB contracts may introduce complexity in contract management and verification.',
                    'Privacy Trade-offs: While RGB enhances privacy, the need to reveal complete token history for payment verification may lead to some privacy degradation over time.',
                ],
            },
            {
                heading: 'Wrapping Up — Enter Tribe RGB',
                paragraphs: [
                    'RGB represents a significant leap forward in bringing advanced smart contract functionality to Bitcoin. By leveraging client-side validation, off-chain data storage, and the security of the Bitcoin network, RGB offers a scalable, private, and versatile solution for building complex applications on top of Bitcoin.',
                    'As the protocol continues to evolve and gain adoption, it has the potential to unlock new use cases and expand the Bitcoin ecosystem beyond simple value transfer.',
                    'Ready to experience it firsthand? Download Tribe RGB today and take the first step toward Bitcoin’s asset revolution.',
                    'The next wave of Bitcoin innovation is here — be part of it.',
                ],
            },
        ],
    },
];

export const getBlogPostBySlug = (slug: string) => blogPosts.find((post) => post.slug === slug);