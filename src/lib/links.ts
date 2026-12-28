/** The parts catalog and the request form live on center.aero. */
export const CATALOG = "https://center.aero";
export const REQUEST = `${CATALOG}/request`;
export const EMAIL = "supply@centeraero.com";
export const PHONE = "+90 530 924 4930";
export const partHref = (pn: string) => `${CATALOG}/parts/${encodeURIComponent(pn.replaceAll("/", "_"))}`;
export const groupHref = (key: string) => `${CATALOG}/parts?group=${key}`;
export const stockMail = (subject: string, body: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
