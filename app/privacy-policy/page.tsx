import type { Metadata } from 'next';
import styles from './privacy-policy.module.css';

export const metadata: Metadata = {
    title: 'Privacy Policy | Bitcoin Tribe',
    description: 'How Bitcoin Tribe and its supporting services handle data.',
};

export default function PrivacyPolicyPage() {
    return (
        <article className={`container ${styles.policy}`}>
            <h1>Privacy Policy</h1>
            <p>
                Bithyve UK Ltd provides Bitcoin Tribe. This policy explains how the app and its supporting services
                handle data when you use them.
            </p>

            <section>
                <h2>Wallet information on your device</h2>
                <p>
                    You can create or restore a wallet without providing an email address or phone number. The app
                    manages your wallet keys and recovery phrase on your device. Bitcoin transactions and the
                    addresses used in them are recorded on the public Bitcoin blockchain.
                </p>
            </section>

            <section>
                <h2>Data used by online services</h2>
                <p>
                    Bitcoin Tribe uses app identifiers to operate services such as backup and recovery. The app
                    encrypts asset backup archives on your device before uploading them to the Relay, which stores
                    them for recovery. The app can also upload encrypted preferences, room records, invoice lists and
                    transfer-note contents for recovery. Wallet or app identifiers, and some transaction references,
                    can accompany a backup.
                </p>
                <p>
                    When you enable notifications, the app can send a Firebase messaging token to the notification
                    service and the Relay so they can deliver messages to your installation. The Android app uses
                    Google Firebase Analytics to measure app usage, including events such as creating an invoice or
                    sending an asset.
                </p>
                <p>
                    Features you choose to use can send additional information. A profile can include a display name
                    or image. A profile image you upload is stored at a publicly accessible URL so the app can display it.
                    If you verify an issuer through X, the app shares the account identifier, display name and username
                    with the Relay to perform that verification. Registered asset information and media can appear in the
                    public asset registry.
                </p>
            </section>

            <section>
                <h2>Uninstalling and deleting data</h2>
                <p>
                    You can stop using Bitcoin Tribe by uninstalling it. Save your recovery phrase and any backups
                    you need before uninstalling. Encrypted backups already uploaded to the Relay can remain available
                    for recovery from a fresh installation. Public blockchain records remain public.
                </p>
                <p>
                    To request deletion of your encrypted Relay backup, email Bitcoin Tribe support at{' '}
                    <a href="mailto:hello@bithyve.com">hello@bithyve.com</a>. Support will delete the encrypted backup
                    stored by the Relay.
                </p>
                <p>
                    For other privacy questions, email <a href="mailto:info@bithyve.com">info@bithyve.com</a>.
                    When you email us, we receive your email address and the details you share so we can respond.
                    Keep your recovery phrase and private keys out of support messages.
                </p>
            </section>
        </article>
    );
}
