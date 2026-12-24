/**
 * Searchable Bank & Payment Method Auto-Templates for Admin Payment Management.
 * Typing any bank name in the admin search bar returns the exact required fields template
 * so the admin only enters their account details.
 */

const STANDARD_PK_BANK_FIELDS = [
  { key: 'accountTitle', label: 'Account Title', placeholder: 'e.g. Muhammad Ali', required: true },
  { key: 'accountNumber', label: 'Account Number', placeholder: 'e.g. 01234567890123', required: true },
  { key: 'iban', label: 'IBAN (24 Characters)', placeholder: 'e.g. PK36MEZN0002140101234567', required: true },
  { key: 'branchCode', label: 'Branch Code', placeholder: 'e.g. 0214', required: false },
  { key: 'branchName', label: 'Branch Name / City', placeholder: 'e.g. Main Clifton Branch, Karachi', required: false },
  { key: 'raastId', label: 'Raast ID (Optional)', placeholder: 'e.g. 03001234567', required: false },
];

const MOBILE_WALLET_FIELDS = [
  { key: 'accountTitle', label: 'Account Holder Name', placeholder: 'e.g. Muhammad Ali', required: true },
  { key: 'accountNumber', label: 'Mobile Wallet Number', placeholder: 'e.g. 03001234567', required: true },
  { key: 'iban', label: 'IBAN / Raast ID (Optional)', placeholder: 'e.g. PK12TMFB0000000012345678', required: false },
];

const INTERNATIONAL_BANK_FIELDS = [
  { key: 'accountTitle', label: 'Beneficiary / Account Title', placeholder: 'Full legal or business name', required: true },
  { key: 'accountNumber', label: 'Account Number / Email', placeholder: 'Account number or payment email', required: true },
  { key: 'iban', label: 'IBAN / Routing Number', placeholder: 'IBAN or ABA Routing Number', required: true },
  { key: 'swiftBic', label: 'SWIFT / BIC Code', placeholder: 'e.g. CHASUS33', required: false },
  { key: 'branchName', label: 'Bank Address / Country', placeholder: 'City, Country', required: false },
];

const BANK_TEMPLATES = [
  // Major Pakistani Commercial & Islamic Banks
  { slug: 'meezan_bank', name: 'Meezan Bank', shortCode: 'MEZN', country: 'Pakistan', category: 'bank', swiftBic: 'MEZNPKKA', fields: STANDARD_PK_BANK_FIELDS },
  { slug: 'hbl', name: 'HBL (Habib Bank Limited)', shortCode: 'HABB', country: 'Pakistan', category: 'bank', swiftBic: 'HABBPKKA', fields: STANDARD_PK_BANK_FIELDS },
  { slug: 'ubl', name: 'UBL (United Bank Limited)', shortCode: 'UNIL', country: 'Pakistan', category: 'bank', swiftBic: 'UNILPKKA', fields: STANDARD_PK_BANK_FIELDS },
  { slug: 'mcb', name: 'MCB Bank Limited', shortCode: 'MUCB', country: 'Pakistan', category: 'bank', swiftBic: 'MUCBPKKA', fields: STANDARD_PK_BANK_FIELDS },
  { slug: 'allied_bank', name: 'Allied Bank (ABL)', shortCode: 'ABPA', country: 'Pakistan', category: 'bank', swiftBic: 'ABPAPKKA', fields: STANDARD_PK_BANK_FIELDS },
  { slug: 'bank_alfalah', name: 'Bank Alfalah', shortCode: 'ALFH', country: 'Pakistan', category: 'bank', swiftBic: 'ALFHPKKA', fields: STANDARD_PK_BANK_FIELDS },
  { slug: 'faysal_bank', name: 'Faysal Bank', shortCode: 'FAYS', country: 'Pakistan', category: 'bank', swiftBic: 'FAYSPKKA', fields: STANDARD_PK_BANK_FIELDS },
  { slug: 'askari_bank', name: 'Askari Bank', shortCode: 'ASCM', country: 'Pakistan', category: 'bank', swiftBic: 'ASCMPKKA', fields: STANDARD_PK_BANK_FIELDS },
  { slug: 'bank_al_habib', name: 'Bank Al Habib', shortCode: 'BAHL', country: 'Pakistan', category: 'bank', swiftBic: 'BAHLPKKA', fields: STANDARD_PK_BANK_FIELDS },
  { slug: 'standard_chartered', name: 'Standard Chartered Pakistan', shortCode: 'SCBL', country: 'Pakistan', category: 'bank', swiftBic: 'SCBLPKKX', fields: STANDARD_PK_BANK_FIELDS },
  { slug: 'js_bank', name: 'JS Bank', shortCode: 'JSBL', country: 'Pakistan', category: 'bank', swiftBic: 'JSBLPKKA', fields: STANDARD_PK_BANK_FIELDS },
  { slug: 'soneri_bank', name: 'Soneri Bank', shortCode: 'SONE', country: 'Pakistan', category: 'bank', swiftBic: 'SONEPKKA', fields: STANDARD_PK_BANK_FIELDS },
  { slug: 'bop', name: 'The Bank of Punjab (BOP)', shortCode: 'BPUN', country: 'Pakistan', category: 'bank', swiftBic: 'BPUNPKKA', fields: STANDARD_PK_BANK_FIELDS },
  { slug: 'nbp', name: 'National Bank of Pakistan (NBP)', shortCode: 'NBPA', country: 'Pakistan', category: 'bank', swiftBic: 'NBPAPKKA', fields: STANDARD_PK_BANK_FIELDS },
  { slug: 'dubai_islamic', name: 'Dubai Islamic Bank Pakistan', shortCode: 'DUIB', country: 'Pakistan', category: 'bank', swiftBic: 'DUIBPKKA', fields: STANDARD_PK_BANK_FIELDS },
  { slug: 'habib_metro', name: 'HabibMetro Bank', shortCode: 'MPBL', country: 'Pakistan', category: 'bank', swiftBic: 'MPBLPKKA', fields: STANDARD_PK_BANK_FIELDS },
  { slug: 'silkbank', name: 'Silkbank', shortCode: 'SAUD', country: 'Pakistan', category: 'bank', swiftBic: 'SAUDPKKA', fields: STANDARD_PK_BANK_FIELDS },

  // Digital & Mobile Wallets
  { slug: 'easypaisa', name: 'EasyPaisa', shortCode: 'EP', country: 'Pakistan', category: 'mobile_wallet', swiftBic: '', fields: MOBILE_WALLET_FIELDS },
  { slug: 'jazzcash', name: 'JazzCash', shortCode: 'JC', country: 'Pakistan', category: 'mobile_wallet', swiftBic: '', fields: MOBILE_WALLET_FIELDS },
  { slug: 'sadapay', name: 'SadaPay', shortCode: 'SADA', country: 'Pakistan', category: 'mobile_wallet', swiftBic: '', fields: MOBILE_WALLET_FIELDS },
  { slug: 'nayapay', name: 'NayaPay', shortCode: 'NAYA', country: 'Pakistan', category: 'mobile_wallet', swiftBic: '', fields: MOBILE_WALLET_FIELDS },
  { slug: 'raast', name: 'Raast Instant Transfer', shortCode: 'RAAST', country: 'Pakistan', category: 'mobile_wallet', swiftBic: '', fields: MOBILE_WALLET_FIELDS },

  // International Transfer Methods
  { slug: 'wise', name: 'Wise (TransferWise)', shortCode: 'WISE', country: 'Global', category: 'international', swiftBic: 'TRWIGB2L', fields: INTERNATIONAL_BANK_FIELDS },
  { slug: 'payoneer', name: 'Payoneer', shortCode: 'PAYO', country: 'Global', category: 'international', swiftBic: '', fields: INTERNATIONAL_BANK_FIELDS },
  { slug: 'revolut', name: 'Revolut', shortCode: 'REVO', country: 'Global', category: 'international', swiftBic: 'REVOGB21', fields: INTERNATIONAL_BANK_FIELDS },
  { slug: 'international_wire', name: 'International Bank Wire (SWIFT / IBAN)', shortCode: 'SWIFT', country: 'Global', category: 'international', swiftBic: '', fields: INTERNATIONAL_BANK_FIELDS },
];

function searchBankTemplates(query = '') {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return BANK_TEMPLATES;

  const matches = BANK_TEMPLATES.filter((b) =>
    b.name.toLowerCase().includes(q) ||
    b.slug.toLowerCase().includes(q) ||
    b.shortCode.toLowerCase().includes(q) ||
    b.country.toLowerCase().includes(q) ||
    b.category.toLowerCase().includes(q)
  );

  // Always offer a ready-to-use custom template when the admin types any new/unlisted bank name
  const exactExists = matches.some((m) => m.name.toLowerCase() === q);
  if (!exactExists && q.length >= 2) {
    const cleanName = String(query).trim();
    const customSlug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'custom_bank';
    matches.push({
      slug: `custom_${customSlug}`,
      name: cleanName,
      shortCode: cleanName.slice(0, 4).toUpperCase(),
      country: 'Custom',
      category: 'bank',
      swiftBic: '',
      isCustomTemplate: true,
      fields: STANDARD_PK_BANK_FIELDS,
    });
  }

  return matches;
}

module.exports = {
  BANK_TEMPLATES,
  STANDARD_PK_BANK_FIELDS,
  MOBILE_WALLET_FIELDS,
  INTERNATIONAL_BANK_FIELDS,
  searchBankTemplates,
};
