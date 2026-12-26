# Hidden pages

Pages the approved design (`prepfio_web_new_look`) does not include. Decided by the owner on 26 December 2026, to
be revisited as a matter of strategy.

The list lives in `src/modules/core/lib/hidden-pages.ts`. While a page is on it:

- its address answers with a temporary redirect (307) to the page standing in for it, so old links, bookmarks and
  blog buttons still lead somewhere;
- it is left out of the navigation, the footer, the blog sidebar, the sitemap and `llms.txt`;
- older moved addresses (`/exams`, `/questions/...`) lead straight to the stand-in.

## Hidden, and already rebuilt in the new design

| Page | Redirects to | What it shows when brought back | Check before bringing it back |
| --- | --- | --- | --- |
| `/pricing` | `/#pricing` | Plans on sale in the app for each published exam | Add plans in the app; without them it has no prices. The home pricing section is hidden until then, so the redirect lands at the top of the home page. |
| `/courses` | `/` | A card for each published exam | Nothing |
| `/pre-nursing` | `/pre-nursing/teas-7` | Cards for TEAS and HESI A2, when published | Nothing |
| `/for-schools` | `/about` | CMS content in the design layout | The CMS text states figures and claims that nothing in the app backs (for example "180+ nursing programs across 41 states", FERPA, SOC 2, LMS sign-on, NCLEX). Verify or remove each. |
| `/questions` | `/free-diagnostic` | Figure It Out steps with a sample question, and the published exams | Nothing |
| `/affiliates` | `/about` | CMS content in the design layout | Verify the commission, cookie and payout terms and the NCLEX and HESI mentions in the CMS. |

## Hidden, still in the earlier design

These are for exams the app does not publish. Rebuild them in the new design before bringing them back.

| Page | Redirects to |
| --- | --- |
| `/nclex` | `/` |
| `/nclex-pn` | `/` |
| `/ccrn` | `/` |
| `/nurse-practitioner` and everything under it | `/` |
| `/nursing-school` | `/` |

`/nclex-rn` is part of the design and is not on the list: it appears as soon as the app publishes NCLEX.

## Shown although the design has no link to them

- `/blog`: part of the current navigation, which is kept.
- `/privacy`, `/terms`, `/refund`, `/cookie-policy`, `/accessibility`: legal pages. The wording of `/refund` still
  mentions NCLEX and a pass guarantee and links to `/pricing`; it is for the owner to change.
- `/free-diagnostic`: the guest sign-up feature.

## Bringing a page back

1. Check the point in the table above.
2. Delete its entry from `HIDDEN_PAGES` and adjust `src/modules/core/lib/__tests__/hidden-pages.test.ts`.
3. Release the website.

To preview a hidden page locally, delete its entry without committing.
