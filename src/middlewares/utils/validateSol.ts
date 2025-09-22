import { PublicKey, Connection } from "@solana/web3.js";

/**
 * Validate if a given address is a valid Solana SPL token mint
 * @param tokenAddress - Solana token mint address
 * @returns true if valid, false otherwise
 */
export async function isValidSolanaToken(tokenAddress: string): Promise<boolean> {
  try {
    // Convert to PublicKey
    const pubKey = new PublicKey(tokenAddress);

    // Connect to Solana mainnet
    const connection = new Connection("https://api.mainnet-beta.solana.com");

    // Fetch account info
    const accountInfo = await connection.getAccountInfo(pubKey);

    if (!accountInfo) return false; // Account does not exist

    // Optional: check if it's a mint account (SPL token)
    // SPL token mint accounts are usually at least 82 bytes long
    if (accountInfo.data.length < 82) return false;

    return true; // Valid SPL token mint
  } catch {
    return false; // Invalid PublicKey or RPC error
  }
}

// -------------------------
// Run the function
// -------------------------
(async () => {
  const tokenAddress = "So11111111111111111111111111111111111111112"; // Example SPL token
  const isValid = await isValidSolanaToken(tokenAddress);
  console.log("Is valid SPL token:", isValid); // true or false
})();
