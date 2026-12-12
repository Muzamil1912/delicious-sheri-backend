/**
 * Centralized NexVora Network (NVX) EVM blockchain configuration.
 *
 * Every network parameter is configurable via environment variables so deployments
 * never depend on hardcoded third-party public chain defaults (e.g., BSC).
 */

function parseChainIdDecimal(raw, fallback) {
  const n = Number(raw);
  return Number.isInteger(n) && n > 0 ? n : fallback;
}

function toHexChainId(decimal) {
  const safe = parseChainIdDecimal(decimal, 74890);
  return `0x${safe.toString(16)}`;
}

function normalizeUrl(raw, fallback) {
  const trimmed = String(raw || '').trim().replace(/\/+$/, '');
  return trimmed || fallback;
}

const MAINNET_CHAIN_ID_DECIMAL = parseChainIdDecimal(process.env.NVX_CHAIN_ID, 74890);
const MAINNET_CHAIN_ID_HEX = String(process.env.NVX_CHAIN_ID_HEX || toHexChainId(MAINNET_CHAIN_ID_DECIMAL)).trim().toLowerCase();

const TESTNET_CHAIN_ID_DECIMAL = parseChainIdDecimal(process.env.NVX_TESTNET_CHAIN_ID, 74891);
const TESTNET_CHAIN_ID_HEX = String(process.env.NVX_TESTNET_CHAIN_ID_HEX || toHexChainId(TESTNET_CHAIN_ID_DECIMAL)).trim().toLowerCase();

const NEXVORA_NETWORK_DEFAULTS = {
  mainnet: {
    key: 'nexvoraMainnet',
    networkName: String(process.env.NVX_NETWORK_NAME || 'NexVora Network').trim(),
    chainIdDecimal: MAINNET_CHAIN_ID_DECIMAL,
    chainIdHex: MAINNET_CHAIN_ID_HEX,
    rpcUrl: normalizeUrl(process.env.NVX_RPC_URL, 'https://rpc.nexvora.network'),
    explorerUrl: normalizeUrl(process.env.NVX_EXPLORER_URL, 'https://explorer.nexvora.network'),
    nativeCurrency: {
      name: String(process.env.NVX_NATIVE_CURRENCY_NAME || 'NexVora').trim(),
      symbol: String(process.env.NVX_NATIVE_CURRENCY_SYMBOL || 'NVX').trim().toUpperCase(),
      decimals: Number(process.env.NVX_DECIMALS ?? 18),
    },
  },
  testnet: {
    key: 'nexvoraTestnet',
    networkName: String(process.env.NVX_TESTNET_NETWORK_NAME || 'NexVora Testnet').trim(),
    chainIdDecimal: TESTNET_CHAIN_ID_DECIMAL,
    chainIdHex: TESTNET_CHAIN_ID_HEX,
    rpcUrl: normalizeUrl(process.env.NVX_TESTNET_RPC_URL, 'https://rpc-testnet.nexvora.network'),
    explorerUrl: normalizeUrl(process.env.NVX_TESTNET_EXPLORER_URL, 'https://explorer-testnet.nexvora.network'),
    faucetUrl: normalizeUrl(process.env.NVX_TESTNET_FAUCET_URL, 'https://faucet.nexvora.network'),
    nativeCurrency: {
      name: String(process.env.NVX_TESTNET_CURRENCY_NAME || 'Testnet NexVora').trim(),
      symbol: String(process.env.NVX_TESTNET_CURRENCY_SYMBOL || 'tNVX').trim(),
      decimals: Number(process.env.NVX_DECIMALS ?? 18),
    },
  },
};

function buildAddEthereumChainParams(network) {
  const chainIdDecimal = parseChainIdDecimal(network?.chainId ?? network?.chainIdDecimal, MAINNET_CHAIN_ID_DECIMAL);
  const chainIdHex = String(network?.chainIdHex || toHexChainId(chainIdDecimal)).trim().toLowerCase();
  const rpcUrl = String(network?.rpcUrl || NEXVORA_NETWORK_DEFAULTS.mainnet.rpcUrl).trim();
  const explorerUrl = String(network?.explorerUrl || '').trim();
  const currency = network?.nativeCurrency || NEXVORA_NETWORK_DEFAULTS.mainnet.nativeCurrency;

  return {
    chainId: chainIdHex,
    chainName: String(network?.name || network?.networkName || NEXVORA_NETWORK_DEFAULTS.mainnet.networkName).trim(),
    nativeCurrency: {
      name: String(currency.name || 'NexVora').trim(),
      symbol: String(currency.symbol || 'NVX').trim(),
      decimals: Number(currency.decimals ?? 18),
    },
    rpcUrls: rpcUrl ? [rpcUrl] : [],
    ...(explorerUrl ? { blockExplorerUrls: [explorerUrl] } : {}),
  };
}

module.exports = {
  NEXVORA_NETWORK_DEFAULTS,
  parseChainIdDecimal,
  toHexChainId,
  buildAddEthereumChainParams,
};
