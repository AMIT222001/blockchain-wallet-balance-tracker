"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getNativeBalance = getNativeBalance;
exports.getERC20Balance = getERC20Balance;
const ethers_1 = require("ethers");
const provider_1 = __importDefault(require("../utils/provider"));
// ✅ Correct way to import TronWeb in an ES-module / TypeScript setup
// (no need for the default/TronWeb juggling)
const tronweb_1 = __importDefault(require("tronweb"));
// Single TronWeb instance for read-only calls
const tronWeb = new tronweb_1.default({
    fullHost: "https://api.trongrid.io" // public RPC endpoint
    // privateKey is optional for read-only queries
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
async function getNativeBalance(chain, wallet) {
    const lower = chain.toLowerCase();
    if (lower === "tron") {
        // TRX is stored in "Sun" (1 TRX = 1e6 Sun)
        const sun = await tronWeb.trx.getBalance(wallet);
        return Number(sun) / 1e6;
    }
    if (lower === "solana") {
        // Not implemented here—use @solana/web3.js if needed
        throw new Error("Solana not implemented yet");
    }
    // EVM-compatible chains (Ethereum, BSC, Polygon, etc.)
    const provider = provider_1.default[lower];
    if (!provider)
        throw new Error(`Unsupported chain: ${chain}`);
    const balance = await provider.getBalance(wallet);
    return Number(ethers_1.ethers.formatEther(balance));
}
/**
 * Get the balance of any ERC-20 token for an EVM chain
 */
async function getERC20Balance(chain, wallet, tokenAddress) {
    const lower = chain.toLowerCase();
    const provider = provider_1.default[lower];
    if (!provider)
        throw new Error(`Unsupported chain: ${chain}`);
    const tokenContract = new ethers_1.ethers.Contract(tokenAddress, ERC20_ABI, provider);
    const checksumAddress = ethers_1.ethers.getAddress(wallet);
    const balance = await tokenContract.balanceOf(checksumAddress);
    // Try to read decimals (fallback to 18)
    let decimals = 18;
    try {
        decimals = await tokenContract.decimals();
    }
    catch {
        /* some tokens skip decimals() */
    }
    return Number(ethers_1.ethers.formatUnits(balance, decimals));
}
