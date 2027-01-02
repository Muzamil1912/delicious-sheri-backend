const { ethers } = require('ethers');
const { NEXVORA_NETWORK_DEFAULTS, buildExplorerTxUrl } = require('../config/nexvoraNetwork');

const ERC20_TRANSFER_ABI = [
  'function transfer(address to, uint256 amount) returns (bool)',
  'function balanceOf(address owner) view returns (uint256)',
  'function decimals() view returns (uint8)',
  'function symbol() view returns (string)',
];

const ZERO_ADDRESS = '0x0000000000000000000000000000000000000000';

/**
 * Resolves NexVora Mainnet RPC, contract, explorer, and treasury hot-wallet settings.
 * Strictly uses Mainnet settings (never mixes Testnet RPC/chainId for real withdrawals).
 */
function resolveMainnetPayoutConfig(novaConfig = {}) {
  const rpcUrl = String(
    process.env.NEXVORA_RPC_URL ||
      process.env.NEXVORA_MAINNET_RPC_URL ||
      process.env.NVX_RPC_URL ||
      novaConfig?.rpcUrl ||
      NEXVORA_NETWORK_DEFAULTS.rpcUrl ||
      ''
  ).trim();

  const chainId = Number(
    process.env.NEXVORA_CHAIN_ID ||
      process.env.NEXVORA_MAINNET_CHAIN_ID ||
      process.env.NVX_CHAIN_ID ||
      novaConfig?.chainIdDecimal ||
      NEXVORA_NETWORK_DEFAULTS.chainIdDecimal ||
      74890
  );

  const explorerUrl = String(
    process.env.NEXVORA_EXPLORER_URL ||
      process.env.NVX_EXPLORER_URL ||
      novaConfig?.explorerUrl ||
      NEXVORA_NETWORK_DEFAULTS.explorerUrl ||
      'https://explorer.nexvora.network'
  )
    .trim()
    .replace(/\/+$/, '');

  const rawContract = String(
    process.env.NVX_TOKEN_CONTRACT_ADDRESS ||
      process.env.NVX_CONTRACT_MAINNET ||
      process.env.NEXVORA_TOKEN_CONTRACT ||
      novaConfig?.tokenContractAddress ||
      ''
  ).trim();

  const contractAddress =
    rawContract && ethers.isAddress(rawContract) && rawContract !== ZERO_ADDRESS
      ? ethers.getAddress(rawContract)
      : '';

  const tokenDecimals = Number(
    process.env.NVX_TOKEN_DECIMALS || process.env.NVX_DECIMALS || novaConfig?.tokenDecimals || 18
  );

  const privateKeyRaw = String(
    process.env.NEXVORA_HOT_WALLET_PRIVATE_KEY ||
      process.env.NVX_TREASURY_PRIVATE_KEY ||
      process.env.TREASURY_PRIVATE_KEY ||
      ''
  ).trim();

  const privateKey = privateKeyRaw
    ? privateKeyRaw.startsWith('0x')
      ? privateKeyRaw
      : `0x${privateKeyRaw}`
    : '';

  let treasuryAddress = '';
  if (privateKey) {
    try {
      treasuryAddress = new ethers.Wallet(privateKey).address;
    } catch {
      treasuryAddress = '';
    }
  }

  return {
    rpcUrl,
    chainId,
    explorerUrl,
    contractAddress,
    tokenDecimals: Number.isFinite(tokenDecimals) ? tokenDecimals : 18,
    privateKey,
    treasuryAddress,
  };
}

/**
 * Returns non-sensitive operational status of the NexVora Mainnet hot-wallet payout engine.
 */
function getTreasuryPayoutStatus(novaConfig = {}) {
  const cfg = resolveMainnetPayoutConfig(novaConfig);
  const missingEnvVars = [];
  if (!cfg.rpcUrl) missingEnvVars.push('NEXVORA_RPC_URL');
  if (!cfg.privateKey || !cfg.treasuryAddress) missingEnvVars.push('NEXVORA_HOT_WALLET_PRIVATE_KEY');

  return {
    armed: Boolean(cfg.rpcUrl && cfg.privateKey && cfg.treasuryAddress),
    rpcUrl: cfg.rpcUrl,
    chainId: cfg.chainId,
    explorerUrl: cfg.explorerUrl,
    contractAddress: cfg.contractAddress || null,
    payoutMode: cfg.contractAddress ? 'ERC-20 NVX Token (with Native Fallback)' : 'Native NVX Transfer',
    treasuryAddress: cfg.treasuryAddress || null,
    missingEnvVars,
  };
}

/**
 * Checks whether a transaction hash is a genuine 66-character 0x EVM hash.
 */
function isRealEvmTxHash(txHash) {
  return /^0x[a-fA-F0-9]{64}$/.test(String(txHash || '').trim());
}

/**
 * Broadcasts a real NVX withdrawal on-chain on NexVora Mainnet from the configured
 * treasury/hot wallet to the user's destination 0x address and waits for confirmation.
 */
async function broadcastNvxOnChainWithdrawal({
  toAddress,
  amountNvx,
  novaConfig = {},
  confirmationTimeoutMs = 45000,
}) {
  const cleanTo = String(toAddress || '').trim();
  if (!ethers.isAddress(cleanTo)) {
    const err = new Error('Destination address is not a valid 0x EVM address.');
    err.code = 'INVALID_RECIPIENT';
    err.statusCode = 400;
    throw err;
  }
  const recipient = ethers.getAddress(cleanTo);

  const numericAmount = Number(amountNvx);
  if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
    const err = new Error('Withdrawal amount must be greater than zero.');
    err.code = 'INVALID_AMOUNT';
    err.statusCode = 400;
    throw err;
  }

  const cfg = resolveMainnetPayoutConfig(novaConfig);
  if (!cfg.rpcUrl) {
    const err = new Error(
      'NexVora Mainnet RPC URL is not configured (set NEXVORA_RPC_URL on the backend). Withdrawal was not sent.'
    );
    err.code = 'RPC_NOT_CONFIGURED';
    err.statusCode = 503;
    throw err;
  }
  if (!cfg.privateKey || !cfg.treasuryAddress) {
    const err = new Error(
      'On-chain payout hot wallet is not configured (set NEXVORA_HOT_WALLET_PRIVATE_KEY on the backend). Balance remains safe.'
    );
    err.code = 'HOT_WALLET_NOT_CONFIGURED';
    err.statusCode = 503;
    throw err;
  }

  const provider = new ethers.JsonRpcProvider(cfg.rpcUrl);
  let network;
  try {
    network = await Promise.race([
      provider.getNetwork(),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('NexVora Mainnet RPC connection timed out.')), 12000)
      ),
    ]);
  } catch (rpcErr) {
    const err = new Error(
      `Could not reach NexVora Mainnet RPC (${cfg.rpcUrl}): ${rpcErr.message || 'RPC unreachable'}`
    );
    err.code = 'RPC_UNREACHABLE';
    err.statusCode = 502;
    throw err;
  }

  const liveChainId = Number(network.chainId);
  if (cfg.chainId && liveChainId !== cfg.chainId) {
    const err = new Error(
      `RPC Chain ID mismatch: expected NexVora Mainnet (${cfg.chainId}) but RPC returned Chain ID ${liveChainId}. Payout aborted to prevent wrong-network transfer.`
    );
    err.code = 'CHAIN_ID_MISMATCH';
    err.statusCode = 502;
    throw err;
  }

  const wallet = new ethers.Wallet(cfg.privateKey, provider);
  const nonce = await provider.getTransactionCount(wallet.address, 'pending');
  const feeData = await provider
    .getFeeData()
    .catch(() => ({ gasPrice: ethers.parseUnits('1.5', 'gwei'), maxFeePerGas: null, maxPriorityFeePerGas: null }));

  const buildGasOverrides = (estimatedGas) => {
    const gasLimit = (estimatedGas * 120n) / 100n;
    const overrides = { nonce, gasLimit };
    if (feeData.maxFeePerGas && feeData.maxPriorityFeePerGas) {
      overrides.maxPriorityFeePerGas = (feeData.maxPriorityFeePerGas * 110n) / 100n;
      overrides.maxFeePerGas = (feeData.maxFeePerGas * 115n) / 100n;
    } else if (feeData.gasPrice) {
      overrides.gasPrice = (feeData.gasPrice * 110n) / 100n;
    }
    return overrides;
  };

  // Determine whether an ERC-20 NVX token contract is deployed on this Mainnet RPC
  let useErc20 = false;
  if (cfg.contractAddress) {
    const code = await provider.getCode(cfg.contractAddress).catch(() => '0x');
    if (code && code !== '0x') {
      useErc20 = true;
    }
  }

  // Format cleanly without scientific notation so ethers.parseUnits handles decimals safely
  const formattedAmt = numericAmount.toFixed(Math.min(8, cfg.tokenDecimals));
  let tx;
  let mode = 'native';

  try {
    if (useErc20) {
      mode = 'erc20';
      const token = new ethers.Contract(cfg.contractAddress, ERC20_TRANSFER_ABI, wallet);
      const decimals = Number(await token.decimals().catch(() => cfg.tokenDecimals));
      const amountWei = ethers.parseUnits(formattedAmt, decimals);

      const treasuryTokenBal = await token.balanceOf(wallet.address);
      if (treasuryTokenBal < amountWei) {
        const err = new Error(
          `Treasury wallet has insufficient NVX ERC-20 balance to fulfill ${numericAmount} NVX withdrawal.`
        );
        err.code = 'INSUFFICIENT_TREASURY_BALANCE';
        err.statusCode = 502;
        throw err;
      }

      const estimatedGas = await token.transfer.estimateGas(recipient, amountWei).catch(() => 90000n);
      tx = await token.transfer(recipient, amountWei, buildGasOverrides(estimatedGas));
    } else {
      mode = 'native';
      const amountWei = ethers.parseEther(formattedAmt);
      const treasuryNativeBal = await provider.getBalance(wallet.address);
      if (treasuryNativeBal <= amountWei) {
        const err = new Error(
          `Treasury wallet has insufficient native NVX balance (plus gas) to fulfill ${numericAmount} NVX withdrawal.`
        );
        err.code = 'INSUFFICIENT_TREASURY_BALANCE';
        err.statusCode = 502;
        throw err;
      }

      const estimatedGas = await provider
        .estimateGas({ from: wallet.address, to: recipient, value: amountWei })
        .catch(() => 21000n);
      tx = await wallet.sendTransaction({
        to: recipient,
        value: amountWei,
        ...buildGasOverrides(estimatedGas),
      });
    }
  } catch (sendErr) {
    if (sendErr.code && sendErr.statusCode) throw sendErr;
    const msg = sendErr?.shortMessage || sendErr?.reason || sendErr?.message || 'On-chain broadcast failed.';
    const err = new Error(`On-chain NVX transfer failed: ${msg}`);
    err.code = 'BROADCAST_FAILED';
    err.statusCode = 502;
    throw err;
  }

  const explorerTxUrl = buildExplorerTxUrl(tx.hash, cfg.explorerUrl);

  // Wait for 1 confirmation within timeout; if still mining, return real 0x txHash as pending confirmation
  try {
    const receipt = await Promise.race([
      tx.wait(1),
      new Promise((resolve) => setTimeout(() => resolve(null), confirmationTimeoutMs)),
    ]);

    if (!receipt) {
      return {
        ok: true,
        status: 'pending',
        pendingConfirmation: true,
        txHash: tx.hash,
        explorerTxUrl,
        chainId: liveChainId,
        mode,
        contractAddress: useErc20 ? cfg.contractAddress : null,
        fromAddress: wallet.address,
        toAddress: recipient,
        blockNumber: null,
        gasUsed: null,
      };
    }

    if (receipt.status === 0) {
      const err = new Error(
        `On-chain transaction reverted (Hash: ${receipt.hash}). User balance has been safely refunded.`
      );
      err.code = 'TX_REVERTED';
      err.txHash = receipt.hash;
      err.explorerTxUrl = explorerTxUrl;
      err.statusCode = 502;
      throw err;
    }

    return {
      ok: true,
      status: 'confirmed',
      pendingConfirmation: false,
      txHash: receipt.hash,
      explorerTxUrl,
      chainId: liveChainId,
      mode,
      contractAddress: useErc20 ? cfg.contractAddress : null,
      fromAddress: wallet.address,
      toAddress: recipient,
      blockNumber: Number(receipt.blockNumber || 0),
      gasUsed: receipt.gasUsed ? receipt.gasUsed.toString() : '0',
    };
  } catch (waitErr) {
    if (waitErr.code === 'TX_REVERTED') throw waitErr;
    // Broadcast succeeded with a real hash; confirmation polling errored transiently
    return {
      ok: true,
      status: 'pending',
      pendingConfirmation: true,
      txHash: tx.hash,
      explorerTxUrl,
      chainId: liveChainId,
      mode,
      contractAddress: useErc20 ? cfg.contractAddress : null,
      fromAddress: wallet.address,
      toAddress: recipient,
      blockNumber: null,
      gasUsed: null,
    };
  }
}

module.exports = {
  resolveMainnetPayoutConfig,
  getTreasuryPayoutStatus,
  isRealEvmTxHash,
  broadcastNvxOnChainWithdrawal,
};
