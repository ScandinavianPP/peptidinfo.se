// Partner stores shown in the "Var hittar man produkterna?" box.
// All partner links are marked rel="sponsored" and labelled as partner links,
// in line with Google's link guidelines and the Swedish Marketing Act (identifiable advertising).

export const PARTNERS = [
  { country: 'Sverige', flag: '🇸🇪', name: 'Premium Peptides', url: 'https://premiumpeptides.se' },
  { country: 'Finland', flag: '🇫🇮', name: 'Premium Peptides', url: 'https://premiumpeptides.fi' },
  { country: 'Danmark', flag: '🇩🇰', name: 'Premium Peptides', url: 'https://premiumpeptides.dk' },
  { country: 'Tyskland', flag: '🇩🇪', name: 'Premium Peptid', url: 'https://premiumpeptid.de' },
  { country: 'Polen', flag: '🇵🇱', name: 'Premium Peptides', url: 'https://premiumpeptides.pl' },
];

// Domains treated as partner/commercial links anywhere in article content.
export const PARTNER_DOMAINS = [
  'penpeptider.com',
  'premiumpeptides.se',
  'premiumpeptides.fi',
  'premiumpeptides.dk',
  'premiumpeptid.de',
  'premiumpeptides.pl',
  'scandinavianpenpeptides.com',
  'scandinavianpenpeptides.fr',
  'scandinavianpenpeptides.de',
];

// The partner box is only shown on pages about non-prescription topics where a store link is
// genuinely useful. It is deliberately NOT shown on:
//  - GH-releasing peptides / muscle building (doping substances under lag 1991:1969 in Sweden)
//  - GLP-1 / prescription medicines (semaglutide, tirzepatide, retatrutide …)
//  - pages about dosing, injections, stacks, doping or legal status
export const PARTNER_BOX_SLUGS = new Set([
  'ghk-cu-guide',
  'kollagen-och-hudforyngring',
  'kollagen-hud',
  'kollagen-peptider',
  'vad-ar-peptider',
  'vad-ar-coa',
  'forvaring-peptider',
  'longevity-oversikt',
  'peptider-framtid',
]);

export function isPartnerUrl(href = '') {
  return PARTNER_DOMAINS.some((d) => href.includes(d));
}

// Adds rel="sponsored noopener" to every partner link inside raw article HTML.
export function markPartnerLinks(html = '') {
  return html.replace(/<a\s+([^>]*?)href="([^"]+)"([^>]*)>/gi, (match, pre, href, post) => {
    if (!isPartnerUrl(href)) return match;
    const attrs = `${pre}${post}`.replace(/\s*rel="[^"]*"/i, '');
    return `<a ${attrs.trim()} href="${href}" rel="sponsored noopener" target="_blank">`.replace(/\s+/g, ' ');
  });
}
