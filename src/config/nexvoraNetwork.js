/**
 * Centralized EVM blockchain configuration for NexVora (NVX).
 *
 * Active default: BNB Smart Chain Testnet (Chain ID 97 / 0x61) with live public RPC
 * and BscScan Testnet explorer for free end-to-end testing before moving to BSC Mainnet (56).
 * Every parameter can be overridden via Render / .env environment variables.
 */

const PLACEHOLDER_CONTRACTS = new Set([
  '0x0000000000000000000000000000000000000000',
  '0x1111111111111111111111111111111111111111',
]);

function parseChainIdDecimal(raw, fallback) {
  const n = Number(raw);
  return Number.isInteger(n) && n > 0 ? n : fallback;
}

function toHexChainId(decimal) {
  const safe = parseChainIdDecimal(decimal, 97);
  return `0x${safe.toString(16)}`;
}

function normalizeUrl(raw, fallback) {
  const trimmed = String(raw || '').trim().replace(/\/+$/, '');
  return trimmed || fallback;
}

function isPlaceholderContract(addr) {
  const clean = String(addr || '').trim().toLowerCase();
  if (!clean) return true;
  return PLACEHOLDER_CONTRACTS.has(clean);
}

function isUnreachableLegacyRpc(url) {
  const clean = String(url || '').trim().toLowerCase();
  return (
    !clean ||
    clean.includes('rpc.nexvora.network') ||
    clean.includes('rpc-testnet.nexvora.network')
  );
}

function isUnreachableLegacyExplorer(url) {
  const clean = String(url || '').trim().toLowerCase();
  return (
    !clean ||
    clean.includes('explorer.nexvora.network') ||
    clean.includes('explorer-testnet.nexvora.network')
  );
}

// Live active default: BSC Testnet (97 / 0x61). Override with NEXVORA_CHAIN_ID=56 & BSC Mainnet RPC when going to Mainnet.
const ACTIVE_CHAIN_ID_DECIMAL = parseChainIdDecimal(
  process.env.NEXVORA_CHAIN_ID || process.env.NVX_CHAIN_ID,
  97
);
const ACTIVE_CHAIN_ID_HEX = String(
  process.env.NEXVORA_CHAIN_ID_HEX ||
    process.env.NVX_CHAIN_ID_HEX ||
    toHexChainId(ACTIVE_CHAIN_ID_DECIMAL)
)
  .trim()
  .toLowerCase();

const IS_BSC_MAINNET = ACTIVE_CHAIN_ID_DECIMAL === 56;

const DEFAULT_ACTIVE_RPC = IS_BSC_MAINNET
  ? 'https://bsc-dataseed.binance.org'
  : 'https://data-seed-prebsc-1-s1.bnbchain.org:8545';
const DEFAULT_ACTIVE_EXPLORER = IS_BSC_MAINNET
  ? 'https://bscscan.com'
  : 'https://testnet.bscscan.com';
const DEFAULT_ACTIVE_NAME = IS_BSC_MAINNET
  ? 'BNB Smart Chain Mainnet'
  : 'BNB Smart Chain Testnet';
const DEFAULT_ACTIVE_CURRENCY_SYMBOL = IS_BSC_MAINNET ? 'BNB' : 'tBNB';
const DEFAULT_ACTIVE_CURRENCY_NAME = IS_BSC_MAINNET ? 'BNB' : 'Testnet BNB';

const NEXVORA_NETWORK_DEFAULTS = {
  mainnet: {
    key: 'nexvoraMainnet',
    networkName: String(
      process.env.NEXVORA_NETWORK_NAME || process.env.NVX_NETWORK_NAME || DEFAULT_ACTIVE_NAME
    ).trim(),
    chainIdDecimal: ACTIVE_CHAIN_ID_DECIMAL,
    chainIdHex: ACTIVE_CHAIN_ID_HEX,
    rpcUrl: normalizeUrl(
      process.env.NEXVORA_RPC_URL || process.env.NVX_RPC_URL,
      DEFAULT_ACTIVE_RPC
    ),
    explorerUrl: normalizeUrl(
      process.env.NEXVORA_EXPLORER_URL || process.env.NVX_EXPLORER_URL,
      DEFAULT_ACTIVE_EXPLORER
    ),
    nativeCurrency: {
      name: String(
        process.env.NVX_NATIVE_CURRENCY_NAME || DEFAULT_ACTIVE_CURRENCY_NAME
      ).trim(),
      symbol: String(
        process.env.NVX_NATIVE_CURRENCY_SYMBOL || DEFAULT_ACTIVE_CURRENCY_SYMBOL
      ).trim(),
      decimals: Number(process.env.NVX_DECIMALS ?? 18),
    },
  },
  testnet: {
    key: 'nexvoraTestnet',
    networkName: String(
      process.env.NVX_TESTNET_NETWORK_NAME || 'BNB Smart Chain Testnet'
    ).trim(),
    chainIdDecimal: parseChainIdDecimal(process.env.NVX_TESTNET_CHAIN_ID, 97),
    chainIdHex: String(
      process.env.NVX_TESTNET_CHAIN_ID_HEX ||
        toHexChainId(parseChainIdDecimal(process.env.NVX_TESTNET_CHAIN_ID, 97))
    )
      .trim()
      .toLowerCase(),
    rpcUrl: normalizeUrl(
      process.env.NVX_TESTNET_RPC_URL,
      'https://data-seed-prebsc-1-s1.bnbchain.org:8545'
    ),
    explorerUrl: normalizeUrl(
      process.env.NVX_TESTNET_EXPLORER_URL,
      'https://testnet.bscscan.com'
    ),
    faucetUrl: normalizeUrl(
      process.env.NVX_TESTNET_FAUCET_URL,
      'https://www.bnbchain.org/en/testnet-faucet'
    ),
    nativeCurrency: {
      name: String(process.env.NVX_TESTNET_CURRENCY_NAME || 'Testnet BNB').trim(),
      symbol: String(process.env.NVX_TESTNET_CURRENCY_SYMBOL || 'tBNB').trim(),
      decimals: Number(process.env.NVX_DECIMALS ?? 18),
    },
  },
  bscMainnetPreset: {
    networkName: 'BNB Smart Chain Mainnet',
    chainIdDecimal: 56,
    chainIdHex: '0x38',
    rpcUrl: 'https://bsc-dataseed.binance.org',
    explorerUrl: 'https://bscscan.com',
    nativeCurrency: { name: 'BNB', symbol: 'BNB', decimals: 18 },
  },
};

function buildAddEthereumChainParams(network) {
  const chainIdDecimal = parseChainIdDecimal(
    network?.chainId ?? network?.chainIdDecimal,
    ACTIVE_CHAIN_ID_DECIMAL
  );
  const chainIdHex = String(network?.chainIdHex || toHexChainId(chainIdDecimal))
    .trim()
    .toLowerCase();
  const rpcUrl = String(network?.rpcUrl || NEXVORA_NETWORK_DEFAULTS.mainnet.rpcUrl).trim();
  const explorerUrl = String(network?.explorerUrl || '').trim();
  const currency = network?.nativeCurrency || NEXVORA_NETWORK_DEFAULTS.mainnet.nativeCurrency;

  return {
    chainId: chainIdHex,
    chainName: String(
      network?.name || network?.networkName || NEXVORA_NETWORK_DEFAULTS.mainnet.networkName
    ).trim(),
    nativeCurrency: {
      name: String(currency.name || DEFAULT_ACTIVE_CURRENCY_NAME).trim(),
      symbol: String(currency.symbol || DEFAULT_ACTIVE_CURRENCY_SYMBOL).trim(),
      decimals: Number(currency.decimals ?? 18),
    },
    rpcUrls: rpcUrl ? [rpcUrl] : [],
    ...(explorerUrl ? { blockExplorerUrls: [explorerUrl] } : {}),
  };
}

function buildExplorerTxUrl(txHash, explorerBaseUrl) {
  const hash = String(txHash || '').trim();
  if (!/^0x[a-fA-F0-9]{64}$/.test(hash)) return '';
  const base = normalizeUrl(
    explorerBaseUrl,
    NEXVORA_NETWORK_DEFAULTS.mainnet.explorerUrl
  );
  return `${base}/tx/${encodeURIComponent(hash)}`;
}

module.exports = {
  NEXVORA_NETWORK_DEFAULTS,
  parseChainIdDecimal,
  toHexChainId,
  normalizeUrl,
  isPlaceholderContract,
  isUnreachableLegacyRpc,
  isUnreachableLegacyExplorer,
  buildAddEthereumChainParams,
  buildExplorerTxUrl,
};
