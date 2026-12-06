/** System GST defaults — legal entity details. Update these (or Admin > GST settings) to your own entity. */
export const GST_COMPANY_DEFAULTS = {
  gstin: process.env.BUSINESS_GSTIN || '',   // empty until you are GST-registered
  legalName: process.env.BUSINESS_LEGAL_NAME || 'Namaank',
  tradeName: process.env.BUSINESS_LEGAL_NAME || 'Namaank',
  registeredState: 'Uttar Pradesh',
  stateCode: '09',
  defaultSacCode: '999799',
  defaultGstRate: 18,
  gstFilingFrequency: 'monthly',
} as const;

export const UNKNOWN_STATE_NAME = 'Unknown';
export const UNKNOWN_STATE_CODE = '00';
