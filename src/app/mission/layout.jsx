import { MISSION_META, pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata(MISSION_META);

export default function MissionLayout({ children }) {
    return children;
}
