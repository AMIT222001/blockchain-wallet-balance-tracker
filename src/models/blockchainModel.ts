import { ethers } from "ethers";
import providers from "../utils/provider";
import {getSolBalance} from "./getSolBalance"
// ✅ Correct way to import TronWeb in an ES-module / TypeScript setup
// (no need for the default/TronWeb juggling)
import { TronWeb } from 'tronweb';
const tronWeb = new TronWeb({
  fullHost: "https://api.trongrid.io",
});

// Minimal ABI to read ERC-20 balances
const ERC20_ABI = [
  "function balanceOf(address owner) view returns (uint256)",
  "function decimals() view returns (uint8)"
];

/**
 * Get the native coin balance for a wallet
 * Supports: Tron (TRX) and any EVM chain present in `providers`
 */
export async function getNativeBalance(chain: string, wallet: string) {
  const lower = chain.toLowerCase();

  if (lower === "tron") {
    // TRX is stored in "Sun" (1 TRX = 1e6 Sun)
    console.log("welcome");
     
    const sun = await tronWeb.trx.getBalance(wallet);
    console.log(Number(sun)/1e6);
    return (Number(sun) / 1e6);
  }

  if (lower === "solana") {
    // Not implemented here—use @solana/web3.js if needed
   return getSolBalance(wallet);
  }

  // EVM-compatible chains (Ethereum, BSC, Polygon, etc.)
  const provider = providers[lower];
  if (!provider) throw new Error(`Unsupported chain: ${chain}`);

  const balance = await provider.getBalance(wallet);
  return Number(ethers.formatEther(balance));
}

/**
 * Get the balance of any ERC-20 token for an EVM chain
 */
export async function getERC20Balance(
  chain: string,
  wallet: string,
  tokenAddress: string
) {
  const lower = chain.toLowerCase();
  const provider = providers[lower];
  if (!provider) throw new Error(`Unsupported chain: ${chain}`);

  const tokenContract = new ethers.Contract(tokenAddress, ERC20_ABI, provider);
  const checksumAddress = ethers.getAddress(wallet);

  const balance = await tokenContract.balanceOf(checksumAddress);

  // Try to read decimals (fallback to 18)
  let decimals = 18;
  try {
    decimals = await tokenContract.decimals();
  } catch {
    /* some tokens skip decimals() */
  }

  return Number(ethers.formatUnits(balance, decimals));
}

