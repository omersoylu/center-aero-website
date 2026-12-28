/** The parts catalog lives on center.aero; its RFQ mailbox feeds the request desk directly. */
export const CATALOG = "https://center.aero";
export const RFQ_EMAIL = "rfq@center.aero";
export const EMAIL = "supply@centeraero.com";
export const PHONE = "+90 530 924 4930";
export const partHref = (pn: string) => `${CATALOG}/parts/${encodeURIComponent(pn.replaceAll("/", "_"))}`;
