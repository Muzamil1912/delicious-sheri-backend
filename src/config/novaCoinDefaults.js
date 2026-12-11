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
  coinName: 'Nova Coin (NexVora)',
  coinSymbol: 'NVX',
  tokenDecimals: 18,
  totalSupply: '1000000000',
  tokenStandard: 'BEP-20 / ERC-20',
  tokenContractAddress: process.env.NVX_CONTRACT_MAINNET || '',
  testnetContractAddress: process.env.NVX_CONTRACT_TESTNET || '',
  networkName: 'BNB Smart Chain Mainnet',
  chainIdDecimal: 56,
  chainIdHex: '0x38',
  rpcUrl: 'https://bsc-dataseed.bnbchain.org',
  explorerUrl: 'https://bscscan.com',
  testnetNetworkName: 'BNB Smart Chain Testnet',
  testnetChainIdDecimal: 97,
  testnetChainIdHex: '0x61',
  testnetRpcUrl: 'https://data-seed-prebsc-1-s1.bnbchain.org:8545',
  testnetExplorerUrl: 'https://testnet.bscscan.com',
  logoUrl: 'https://nova-coin-d74c9.web.app/logo.png',
  websiteUrl: 'https://nova-coin-d74c9.web.app',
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

  return {
    tokenName: config?.coinName || DEFAULT_COIN_METADATA.coinName,
    symbol: config?.coinSymbol || DEFAULT_COIN_METADATA.coinSymbol,
    decimals: Number(config?.tokenDecimals ?? DEFAULT_COIN_METADATA.tokenDecimals),
    totalSupply: DEFAULT_COIN_METADATA.totalSupply,
    tokenStandard: config?.tokenStandard || DEFAULT_COIN_METADATA.tokenStandard,
    contractAddress: config?.tokenContractAddress || DEFAULT_COIN_METADATA.tokenContractAddress,
    testnetContractAddress: config?.testnetContractAddress || DEFAULT_COIN_METADATA.testnetContractAddress,
    logoUrl: config?.logoUrl || DEFAULT_COIN_METADATA.logoUrl,
    websiteUrl: DEFAULT_COIN_METADATA.websiteUrl,
    coinValueUsd: Number(config?.coinValueUsd) || 0.1,
    coinValuePkr: Number(config?.coinValuePkr) || 28,
    network: {
      name: config?.networkName || DEFAULT_COIN_METADATA.networkName,
      chainId: Number(config?.chainIdDecimal ?? DEFAULT_COIN_METADATA.chainIdDecimal),
      chainIdHex: config?.chainIdHex || DEFAULT_COIN_METADATA.chainIdHex,
      rpcUrl: config?.rpcUrl || DEFAULT_COIN_METADATA.rpcUrl,
      explorerUrl: config?.explorerUrl || DEFAULT_COIN_METADATA.explorerUrl,
      nativeCurrency: { name: 'BNB', symbol: 'BNB', decimals: 18 },
    },
    testnet: {
      name: config?.testnetNetworkName || DEFAULT_COIN_METADATA.testnetNetworkName,
      chainId: Number(config?.testnetChainIdDecimal ?? DEFAULT_COIN_METADATA.testnetChainIdDecimal),
      chainIdHex: config?.testnetChainIdHex || DEFAULT_COIN_METADATA.testnetChainIdHex,
      rpcUrl: config?.testnetRpcUrl || DEFAULT_COIN_METADATA.testnetRpcUrl,
      explorerUrl: config?.testnetExplorerUrl || DEFAULT_COIN_METADATA.testnetExplorerUrl,
      nativeCurrency: { name: 'tBNB', symbol: 'tBNB', decimals: 18 },
    },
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
  DEFAULT_COIN_METADATA,
  buildCoinMetadataPayload,
};
