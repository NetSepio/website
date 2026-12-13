import NavBar from '../components/NavBar';
import ManifestoHero from '../components/home/ManifestoHero';
import MissionVision from '../components/home/MissionVision';
import ErebrusSection from '../components/home/ErebrusSection';
import SotreusSection from '../components/home/SotreusSection';
import Winners from '../components/Winner';
import Subscribe from '../components/Subscribe';
import Footer from '../components/Footer';
import { HOME_META, pageMetadata } from '../lib/seo';

export const metadata = pageMetadata(HOME_META);

export default function Home() {
    return (
        <>
            <NavBar />
            <main className="min-h-screen w-full overflow-x-clip bg-ink">
                <ManifestoHero />
                <MissionVision />
                <ErebrusSection />
                <SotreusSection />
                <Winners />
                <Subscribe />
            </main>
            <Footer />
        </>
    );
}
