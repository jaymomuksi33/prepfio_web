import { createLegalPage } from '@/modules/legal/lib/legal-page';

const { generateMetadata, LegalRoutePage } = createLegalPage('terms', '/terms');

export { generateMetadata };
export default LegalRoutePage;
