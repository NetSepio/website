import React from 'react';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import LostPage from '../components/LostPage';
import NetworkGlobe from '../components/visuals/NetworkGlobe';

export const metadata = {
    title: 'Page not found | NetSepio',
    description: 'This page is not on netsepio.com. Head back home, or explore Erebrus and Sotreus.',
    robots: { index: false, follow: true },
};

export default function NotFound() {
    return (
        <>
            <NavBar />
            <main className="w-full overflow-x-clip bg-ink">
                <section aria-labelledby="not-found-title" className="bg-ink-radial relative overflow-hidden">
                    <div aria-hidden="true" className="absolute inset-y-0 -right-[45%] w-[120%] opacity-30 lg:-right-[30%] lg:w-[90%]">
                        <NetworkGlobe scale={0.42} />
                    </div>
                    <LostPage />
                </section>
            </main>
            <Footer />
        </>
    );
}
