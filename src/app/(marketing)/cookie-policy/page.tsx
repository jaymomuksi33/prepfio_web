import { createLegalPage } from '@/modules/legal/lib/legal-page';

const { generateMetadata, LegalRoutePage } = createLegalPage('cookie-policy', '/cookie-policy');

export { generateMetadata };
export default LegalRoutePage;
