import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';

export const metadata = {
    title: 'BrainlyHQ - Central Hub',
    description: 'We engineer advanced bots, cross-platform modules, and data synchronization arrays to secure, gamify, and expand modern learning spaces.',
    icons: {
        icon: '/assets/BRAINLYHQ LOGO.png',
        apple: '/assets/icon-192.png',
    },
    manifest: '/manifest.json',
};

export const viewport = {
    themeColor: '#3da80a',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" data-theme="light">
            <head>
                <link rel="icon" type="image/png" href="/assets/BRAINLYHQ LOGO.png" />
            </head>
            <body>
                <Header />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}
