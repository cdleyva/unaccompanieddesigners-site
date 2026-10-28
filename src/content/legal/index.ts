import * as rootedAndRemedied from "./rooted-and-remedied";

export type LegalContent = {
  privacy?: string;
  terms?: string;
  deleteAccount?: string;
  lastUpdated: string;
  /** Set when the Privacy Policy was revised separately from the others. */
  privacyLastUpdated?: string;
};

/**
 * Legal copy, per product id. A product with no entry here renders the honest
 * "not written yet" placeholder rather than invented text — see LegalPage.
 */
const registry: Record<string, LegalContent> = {
  "rooted-and-remedied": {
    privacy: rootedAndRemedied.privacy,
    terms: rootedAndRemedied.terms,
    deleteAccount: rootedAndRemedied.deleteAccount,
    lastUpdated: rootedAndRemedied.lastUpdated,
    privacyLastUpdated: rootedAndRemedied.privacyLastUpdated,
  },
};

export function getLegal(productId: string): LegalContent | undefined {
  return registry[productId];
}
