const {
  NEXVORA_NETWORK_DEFAULTS,
  parseChainIdDecimal,
  toHexChainId,
  isPlaceholderContract,
  isUnreachableLegacyRpc,
  isUnreachableLegacyExplorer,
  buildAddEthereumChainParams,
} = require('./nexvoraNetwork');

const NEXVORA_TOKEN_ABI = [
  { inputs: [], stateMutability: 'nonpayable', type: 'constructor' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'address', name: 'owner', type: 'address' }, { indexed: true, internalType: 'address', name: 'spender', type: 'address' }, { indexed: false, internalType: 'uint256', name: 'value', type: 'uint256' }], name: 'Approval', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'address', name: 'previousOwner', type: 'address' }, { indexed: true, internalType: 'address', name: 'newOwner', type: 'address' }], name: 'OwnershipTransferred', type: 'event' },
  { anonymous: false, inputs: [{ indexed: false, internalType: 'address', name: 'account', type: 'address' }], name: 'Paused', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'address', name: 'from', type: 'address' }, { indexed: false, internalType: 'uint256', name: 'amount', type: 'uint256' }], name: 'TokensBurned', type: 'event' },
  { anonymous: false, inputs: [{ indexed: true, internalType: 'address', name: 'from', type: 'address' }, { indexed: true, internalType: 'address', name: 'to', type: 'address' }, { indexed: false, internalType: 'uint256', name: 'value', type: 'uint256' }], name: 'Transfer', type: 'event' },
  { anonymous: false, inputs: [{ indexed: false, internalType: 'address', name: 'account', type: 'address' }], name: 'Unpaused', type: 'event' },
  { inputs: [], name: 'MAX_SUPPLY', outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }], stateMutability: 'view', type: 'function' },
  { inputs: [{ internalType: 'address', name: 'tokenOwner', type: 'address' }, { internalType: 'address', name: 'spender', type: 'address' }], name: 'allowance', outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }], stateMutability: 'view', type: 'function' },
  { inputs: [{ internalType: 'address', name: 'spender', type: 'address' }, { internalType: 'uint256', name: 'amount', type: 'uint256' }], name: 'approve', outputs: [{ internalType: 'bool', name: '', type: 'bool' }], stateMutability: 'nonpayable', type: 'function' },
  { inputs: [{ internalType: 'address', name: 'account', type: 'address' }], name: 'balanceOf', outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }], stateMutability: 'view', type: 'function' },
  { inputs: [{ internalType: 'uint256', name: 'amount', type: 'uint256' }], name: 'burn', outputs: [], stateMutability: 'nonpayable', type: 'function' },
  { inputs: [{ internalType: 'address', name: 'account', type: 'address' }, { internalType: 'uint256', name: 'amount', type: 'uint256' }], name: 'burnFrom', outputs: [], stateMutability: 'nonpayable', type: 'function' },
  { inputs: [], name: 'decimals', outputs: [{ internalType: 'uint8', name: '', type: 'uint8' }], stateMutability: 'view', type: 'function' },
  { inputs: [{ internalType: 'address', name: 'spender', type: 'address' }, { internalType: 'uint256', name: 'subtractedValue', type: 'uint256' }], name: 'decreaseAllowance', outputs: [{ internalType: 'bool', name: '', type: 'bool' }], stateMutability: 'nonpayable', type: 'function' },
  { inputs: [{ internalType: 'address', name: 'spender', type: 'address' }, { internalType: 'uint256', name: 'addedValue', type: 'uint256' }], name: 'increaseAllowance', outputs: [{ internalType: 'bool', name: '', type: 'bool' }], stateMutability: 'nonpayable', type: 'function' },
  { inputs: [], name: 'name', outputs: [{ internalType: 'string', name: '', type: 'string' }], stateMutability: 'view', type: 'function' },
  { inputs: [], name: 'owner', outputs: [{ internalType: 'address', name: '', type: 'address' }], stateMutability: 'view', type: 'function' },
  { inputs: [], name: 'pause', outputs: [], stateMutability: 'nonpayable', type: 'function' },
  { inputs: [], name: 'paused', outputs: [{ internalType: 'bool', name: '', type: 'bool' }], stateMutability: 'view', type: 'function' },
  { inputs: [], name: 'recoverBNB', outputs: [], stateMutability: 'nonpayable', type: 'function' },
  { inputs: [{ internalType: 'address', name: 'tokenAddress', type: 'address' }, { internalType: 'uint256', name: 'tokenAmount', type: 'uint256' }], name: 'recoverToken', outputs: [], stateMutability: 'nonpayable', type: 'function' },
  { inputs: [], name: 'renounceOwnership', outputs: [], stateMutability: 'nonpayable', type: 'function' },
  { inputs: [], name: 'symbol', outputs: [{ internalType: 'string', name: '', type: 'string' }], stateMutability: 'view', type: 'function' },
  { inputs: [], name: 'totalSupply', outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }], stateMutability: 'view', type: 'function' },
  { inputs: [{ internalType: 'address', name: 'to', type: 'address' }, { internalType: 'uint256', name: 'amount', type: 'uint256' }], name: 'transfer', outputs: [{ internalType: 'bool', name: '', type: 'bool' }], stateMutability: 'nonpayable', type: 'function' },
  { inputs: [{ internalType: 'address', name: 'from', type: 'address' }, { internalType: 'address', name: 'to', type: 'address' }, { internalType: 'uint256', name: 'amount', type: 'uint256' }], name: 'transferFrom', outputs: [{ internalType: 'bool', name: '', type: 'bool' }], stateMutability: 'nonpayable', type: 'function' },
  { inputs: [{ internalType: 'address', name: 'newOwner', type: 'address' }], name: 'transferOwnership', outputs: [], stateMutability: 'nonpayable', type: 'function' },
  { inputs: [], name: 'unpause', outputs: [], stateMutability: 'nonpayable', type: 'function' },
  { stateMutability: 'payable', type: 'receive' },
];

const DEFAULT_COIN_METADATA = {
  coinName: process.env.NVX_TOKEN_NAME || 'NexVora',
  coinSymbol: String(process.env.NVX_SYMBOL || 'NVX').trim().toUpperCase(),
  tokenDecimals: Number(process.env.NVX_TOKEN_DECIMALS || process.env.NVX_DECIMALS || 18),
  totalSupply: process.env.NVX_TOTAL_SUPPLY || '10000000',
  tokenStandard: process.env.NVX_TOKEN_STANDARD || 'BEP-20 / ERC-20',
  tokenContractAddress:
    process.env.NVX_TOKEN_CONTRACT_ADDRESS ||
    process.env.NVX_CONTRACT_MAINNET ||
    process.env.NEXVORA_TOKEN_CONTRACT ||
    '',
  testnetContractAddress:
    process.env.NVX_CONTRACT_TESTNET ||
    process.env.NVX_TOKEN_CONTRACT_ADDRESS ||
    '',
  networkName: NEXVORA_NETWORK_DEFAULTS.mainnet.networkName,
  chainIdDecimal: NEXVORA_NETWORK_DEFAULTS.mainnet.chainIdDecimal,
  chainIdHex: NEXVORA_NETWORK_DEFAULTS.mainnet.chainIdHex,
  rpcUrl: NEXVORA_NETWORK_DEFAULTS.mainnet.rpcUrl,
  explorerUrl: NEXVORA_NETWORK_DEFAULTS.mainnet.explorerUrl,
  testnetNetworkName: NEXVORA_NETWORK_DEFAULTS.testnet.networkName,
  testnetChainIdDecimal: NEXVORA_NETWORK_DEFAULTS.testnet.chainIdDecimal,
  testnetChainIdHex: NEXVORA_NETWORK_DEFAULTS.testnet.chainIdHex,
  testnetRpcUrl: NEXVORA_NETWORK_DEFAULTS.testnet.rpcUrl,
  testnetExplorerUrl: NEXVORA_NETWORK_DEFAULTS.testnet.explorerUrl,
  logoUrl: process.env.NVX_LOGO_URL || 'https://nova-coin-d74c9.web.app/logo.png',
  websiteUrl: process.env.NVX_WEBSITE_URL || 'https://nova-coin-d74c9.web.app',
  merchantNexoraWallet: process.env.MERCHANT_NEXORA_WALLET || 'NVX-MERCHANT-VAULT',
  merchantMetamaskWallet: process.env.MERCHANT_METAMASK_WALLET || '',
  agentAutoFulfill: true,
  agentName: 'AURA',
};

function buildCoinMetadataPayload(config) {
  const abiText = config?.tokenAbiJson && String(config.tokenAbiJson).trim()
    ? String(config.tokenAbiJson).trim()
    : JSON.stringify(NEXVORA_TOKEN_ABI, null, 2);

  let parsedAbi = NEXVORA_TOKEN_ABI;
  try {
    parsedAbi = JSON.parse(abiText);
  } catch {
    parsedAbi = NEXVORA_TOKEN_ABI;
  }

  const symbol = config?.coinSymbol || DEFAULT_COIN_METADATA.coinSymbol;
  const decimals = Number(config?.tokenDecimals ?? DEFAULT_COIN_METADATA.tokenDecimals);

  // Replace unreachable legacy custom RPC/chain stored in DB with active live BSC Testnet / env defaults
  const dbRpcUnreachable = isUnreachableLegacyRpc(config?.rpcUrl);
  const envRpcOverride = String(process.env.NEXVORA_RPC_URL || process.env.NVX_RPC_URL || '').trim();
  const envChainOverride = parseChainIdDecimal(process.env.NEXVORA_CHAIN_ID || process.env.NVX_CHAIN_ID, 0);
  const envExplorerOverride = String(process.env.NEXVORA_EXPLORER_URL || process.env.NVX_EXPLORER_URL || '').trim();

  const resolvedMainnetChainId =
    envChainOverride ||
    (dbRpcUnreachable
      ? DEFAULT_COIN_METADATA.chainIdDecimal
      : parseChainIdDecimal(config?.chainIdDecimal, DEFAULT_COIN_METADATA.chainIdDecimal));
  const resolvedMainnetHex = toHexChainId(resolvedMainnetChainId);

  const resolvedMainnetRpc =
    envRpcOverride ||
    (dbRpcUnreachable ? DEFAULT_COIN_METADATA.rpcUrl : config?.rpcUrl || DEFAULT_COIN_METADATA.rpcUrl);

  const resolvedMainnetExplorer =
    envExplorerOverride ||
    (isUnreachableLegacyExplorer(config?.explorerUrl)
      ? DEFAULT_COIN_METADATA.explorerUrl
      : config?.explorerUrl || DEFAULT_COIN_METADATA.explorerUrl);

  const resolvedMainnetName =
    dbRpcUnreachable
      ? DEFAULT_COIN_METADATA.networkName
      : config?.networkName || DEFAULT_COIN_METADATA.networkName;

  const isBscTestnet = resolvedMainnetChainId === 97;
  const isBscMainnet = resolvedMainnetChainId === 56;
  const nativeSymbol = isBscTestnet
    ? 'tBNB'
    : isBscMainnet
    ? 'BNB'
    : NEXVORA_NETWORK_DEFAULTS.mainnet.nativeCurrency.symbol;
  const nativeName = isBscTestnet
    ? 'Testnet BNB'
    : isBscMainnet
    ? 'BNB'
    : NEXVORA_NETWORK_DEFAULTS.mainnet.nativeCurrency.name;

  const dbTestnetRpcUnreachable = isUnreachableLegacyRpc(config?.testnetRpcUrl);
  const testnetChainId = dbTestnetRpcUnreachable
    ? DEFAULT_COIN_METADATA.testnetChainIdDecimal
    : parseChainIdDecimal(config?.testnetChainIdDecimal, DEFAULT_COIN_METADATA.testnetChainIdDecimal);
  const testnetChainIdHex = toHexChainId(testnetChainId);

  const network = {
    name: resolvedMainnetName,
    chainId: resolvedMainnetChainId,
    chainIdHex: resolvedMainnetHex,
    rpcUrl: resolvedMainnetRpc,
    explorerUrl: resolvedMainnetExplorer,
    nativeCurrency: {
      name: nativeName,
      symbol: nativeSymbol,
      decimals: 18,
    },
  };

  const testnet = {
    name: dbTestnetRpcUnreachable
      ? DEFAULT_COIN_METADATA.testnetNetworkName
      : config?.testnetNetworkName || DEFAULT_COIN_METADATA.testnetNetworkName,
    chainId: testnetChainId,
    chainIdHex: testnetChainIdHex,
    rpcUrl: dbTestnetRpcUnreachable
      ? DEFAULT_COIN_METADATA.testnetRpcUrl
      : config?.testnetRpcUrl || DEFAULT_COIN_METADATA.testnetRpcUrl,
    explorerUrl: isUnreachableLegacyExplorer(config?.testnetExplorerUrl)
      ? DEFAULT_COIN_METADATA.testnetExplorerUrl
      : config?.testnetExplorerUrl || DEFAULT_COIN_METADATA.testnetExplorerUrl,
    faucetUrl: NEXVORA_NETWORK_DEFAULTS.testnet.faucetUrl,
    nativeCurrency: {
      name: 'Testnet BNB',
      symbol: 'tBNB',
      decimals: 18,
    },
  };

  // Never serve placeholder 0x1111...1111 contract address to MetaMask or payout services
  const envContract = String(
    process.env.NVX_TOKEN_CONTRACT_ADDRESS ||
      process.env.NVX_CONTRACT_MAINNET ||
      process.env.NEXVORA_TOKEN_CONTRACT ||
      ''
  ).trim();
  const dbContract = isPlaceholderContract(config?.tokenContractAddress)
    ? ''
    : String(config?.tokenContractAddress || '').trim();
  const resolvedContract = !isPlaceholderContract(envContract) ? envContract : dbContract;

  const dbTestnetContract = isPlaceholderContract(config?.testnetContractAddress)
    ? ''
    : String(config?.testnetContractAddress || '').trim();
  const resolvedTestnetContract = dbTestnetContract || resolvedContract;

  return {
    tokenName: config?.coinName || DEFAULT_COIN_METADATA.coinName,
    symbol,
    decimals,
    totalSupply: DEFAULT_COIN_METADATA.totalSupply,
    tokenStandard: config?.tokenStandard || DEFAULT_COIN_METADATA.tokenStandard,
    contractAddress: resolvedContract,
    testnetContractAddress: resolvedTestnetContract,
    logoUrl: config?.logoUrl || DEFAULT_COIN_METADATA.logoUrl,
    websiteUrl: DEFAULT_COIN_METADATA.websiteUrl,
    coinValueUsd: Number(config?.coinValueUsd) || 0.1,
    coinValuePkr: Number(config?.coinValuePkr) || 28,
    network,
    testnet,
    metamaskParams: {
      mainnet: buildAddEthereumChainParams(network),
      testnet: buildAddEthereumChainParams(testnet),
    },
    defaults: NEXVORA_NETWORK_DEFAULTS,
    merchantWallets: {
      nexoraWallet: config?.merchantNexoraWallet || DEFAULT_COIN_METADATA.merchantNexoraWallet,
      metamaskWallet: config?.merchantMetamaskWallet || DEFAULT_COIN_METADATA.merchantMetamaskWallet,
    },
    abi: parsedAbi,
    abiJson: abiText,
    agentName: config?.agentName || DEFAULT_COIN_METADATA.agentName,
    agentAutoFulfill: config?.agentAutoFulfill !== false,
  };
}

module.exports = {
  NEXVORA_TOKEN_ABI,
  NEXVORA_NETWORK_DEFAULTS,
  DEFAULT_COIN_METADATA,
  buildCoinMetadataPayload,
};
