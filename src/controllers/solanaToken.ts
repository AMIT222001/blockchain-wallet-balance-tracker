import { Request, Response } from "express";
import { Connection, PublicKey, TokenAccountsFilter } from "@solana/web3.js";

export const getSolanaTokenBalance = async (req: Request, res: Response) => {
  try {
    const { wallet, tokenAddress } = req.body;
    if (!wallet || !tokenAddress) {
      return res.status(400).json({ error: "Missing wallet or tokenAddress" });
    }

    const connection = new Connection("https://api.mainnet-beta.solana.com");
    const owner = new PublicKey(wallet);
    const mint = new PublicKey(tokenAddress);

    // Use getParsedTokenAccountsByOwner instead to get parsed data
    const tokenAccounts = await connection.getParsedTokenAccountsByOwner(
      owner, 
      { mint } as TokenAccountsFilter
    );

    if (!tokenAccounts.value || tokenAccounts.value.length === 0) {
      return res.json({ chain: "solana", wallet, tokenAddress, balance: 0 });
    }

    let balance = 0;
    // Get first token account
    const account = tokenAccounts.value[0].account;
    
    // Now we can safely access the parsed data
    if (
      account.data &&
      typeof account.data === "object" &&
      "parsed" in account.data &&
      account.data.parsed?.info?.tokenAmount?.uiAmount != null
    ) {
      balance = account.data.parsed.info.tokenAmount.uiAmount;
    }

    res.json({ chain: "solana", wallet, tokenAddress, balance });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};