import { createLegalPage } from '@/modules/legal/lib/legal-page';

const { generateMetadata, LegalRoutePage } = createLegalPage('privacy', '/privacy');

export { generateMetadata };
export default LegalRoutePage;
