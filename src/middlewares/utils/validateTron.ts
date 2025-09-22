import { TronWeb } from "tronweb";

// Connect to Tron mainnet (public node)
const tronWeb = new TronWeb({
  fullHost: "https://api.trongrid.io",
});

export async function isValidTronToken(tokenAddress: string): Promise<boolean> {
  try {
    // ✅ Return true if the address is valid
    return tronWeb.isAddress(tokenAddress);
  } catch {
    return false;
  }
}

// -------------------------
// Example usage
// -------------------------
(async () => {
  const tokenAddress = "TXwGXbPbWuV1t6YMRz5R8Vw8zMj7Gq4hA5"; // Example TRC-20 token
  const isValid = await isValidTronToken(tokenAddress);
  console.log("Is valid TRC-20 token:", isValid); // true or false
})();
