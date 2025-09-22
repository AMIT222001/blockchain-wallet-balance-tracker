import { Connection, clusterApiUrl, PublicKey } from "@solana/web3.js";

// Connect to the Solana mainnet
const connection = new Connection(clusterApiUrl("mainnet-beta"));

export async function getSolBalance(wallet: string) {
  try {
    const publicKey = new PublicKey(wallet);
    const lamports = await connection.getBalance(publicKey);
    const sol = lamports / 1e9; // 1 SOL = 10^9 lamports
    return sol;
  } catch (err) {
    console.error("Error fetching Solana balance:", err);
    return 0;
  }
}

