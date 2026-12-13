import NavBar from '../../components/NavBar';
import Footer from '../../components/Footer';
import ErebrusPage from '../../components/erebrus/ErebrusPage';
import { EREBRUS_META, pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata(EREBRUS_META);

export default function Erebrus() {
    return (
        <>
            <NavBar />
            <main className="min-h-screen w-full overflow-x-clip bg-ink">
                <ErebrusPage />
            </main>
            <Footer />
        </>
    );
}
