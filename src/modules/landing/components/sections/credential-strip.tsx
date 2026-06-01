import { fetchCredentialStripSection } from '@/modules/sections/lib/api-client';
import { CredentialStripView } from './credential-strip.view';

/**
 * Block 2 (per landing-page-blueprint.md) — consolidated trust strip. Server
 * wrapper: fetches the `sections/credential-strip` singleton and hands it to
 * the client view (which owns the rotating live ticker). Call sites render
 * `<CredentialStrip />` unchanged.
 */
export async function CredentialStrip() {
  const content = await fetchCredentialStripSection();
  return <CredentialStripView content={content} />;
}
