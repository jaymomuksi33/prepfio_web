import Script from 'next/script';
import { fetchSiteGlobals } from '@/modules/globals/lib/api-client';

/**
 * Injects analytics/pixel snippets whose IDs are entered in the Statamic CP
 * (`settings` global → Tracking tab). Each block is gated on a non-empty ID,
 * so a VA enables a tool simply by pasting its ID — no code change, no deploy.
 *
 * Tag Manager waits for the page to finish loading (`lazyOnload`): loaded any
 * earlier it was most of the time the page could not respond. The rest use
 * `next/script`'s default `afterInteractive`. Either guarantees execution (unlike raw `<script>` tags injected via innerHTML, which
 * browsers refuse to run). Google Tag Manager alone can drive every other tag
 * from its own dashboard once its container ID is set here.
 */
/**
 * Strict ID formats. The values come from the CP (trusted-admin), but a VA
 * could still paste a malformed string — these snippets interpolate the ID
 * straight into inline script bodies and an iframe `src`, so an unvalidated
 * value is a script-injection vector. We refuse to emit a tag whose ID doesn't
 * match its provider's real format, which both blocks injection and avoids
 * shipping a broken pixel.
 */
const GTM_RE = /^GTM-[A-Z0-9]{4,12}$/;
const GA4_RE = /^G-[A-Z0-9]{6,15}$/;
const META_PIXEL_RE = /^[0-9]{6,20}$/;

export async function TrackingScripts() {
  const { tracking } = await fetchSiteGlobals();
  const gtmId = GTM_RE.test(tracking.gtmId) ? tracking.gtmId : '';
  const ga4Id = GA4_RE.test(tracking.ga4Id) ? tracking.ga4Id : '';
  const metaPixelId = META_PIXEL_RE.test(tracking.metaPixelId) ? tracking.metaPixelId : '';

  if (!gtmId && !ga4Id && !metaPixelId) return null;

  return (
    <>
      {gtmId ? (
        <>
          <Script id="gtm-init" strategy="lazyOnload">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
              title="Google Tag Manager"
            />
          </noscript>
        </>
      ) : null}

      {ga4Id ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`} />
          <Script id="ga4-init">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga4Id}');`}
          </Script>
        </>
      ) : null}

      {metaPixelId ? (
        <Script id="meta-pixel">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixelId}');fbq('track','PageView');`}
        </Script>
      ) : null}
    </>
  );
}
