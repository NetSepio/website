import NavBar from '../../components/NavBar';
import Footer from '../../components/Footer';
import ErebrusPage from '../../components/erebrus/ErebrusPage';
import { EREBRUS_META, JsonLd, erebrusJsonLd, pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata(EREBRUS_META);

export default function Erebrus() {
    return (
        <>
            <JsonLd data={erebrusJsonLd} />
            <NavBar />
            <main className="min-h-screen w-full overflow-x-clip bg-ink">
                <ErebrusPage />
            </main>
            <Footer />
        </>
    );
}
