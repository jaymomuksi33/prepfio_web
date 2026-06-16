import { createLegalPage } from '@/modules/legal/lib/legal-page';

const { generateMetadata, LegalRoutePage } = createLegalPage('accessibility', '/accessibility');

export { generateMetadata };
export default LegalRoutePage;
