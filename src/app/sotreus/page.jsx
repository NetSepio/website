import NavBar from '../../components/NavBar';
import Footer from '../../components/Footer';
import SotreusPage from '../../components/sotreus/SotreusPage';
import { SOTREUS_META, JsonLd, sotreusJsonLd, pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata(SOTREUS_META);

export default function Sotreus() {
    return (
        <>
            <JsonLd data={sotreusJsonLd} />
            <NavBar />
            <main className="min-h-screen w-full overflow-x-clip bg-ink">
                <SotreusPage />
            </main>
            <Footer />
        </>
    );
}
