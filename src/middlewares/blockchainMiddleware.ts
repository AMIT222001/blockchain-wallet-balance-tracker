import providers from "../utils/provider";
import { NextFunction, Request, Response } from "express";
import { ethers } from "ethers";
import { TronWeb } from "tronweb";
import { PublicKey } from "@solana/web3.js";
import { isValidSolanaToken } from "./utils/validatesol";
import { isValidTronToken } from "./utils/validateTron";
export async function validateContract(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { chain, address } = req.body;
  const lower = chain.toLowerCase();

  const provider = providers[lower];
  if (!provider) return res.status(400).json({ message: "Unsupported chain" });

  const code = await provider.getCode(address);
  if (code !== "0x") {
    return next();
  } else {
    return res.status(400).json({ message: "Not a valid contract" });
  }
}

export async function validateWallet(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { wallet, chain } = req.body;
    const lower = chain.toLowerCase();

    if (lower === "solana") {
      try {
        const pubKey = new PublicKey(wallet);
        if (pubKey.toBytes().length !== 32) {
          throw new Error("Invalid length");
        }
        return next();
      } catch {
        return res.status(400).json({ message: "Solana address not valid" });
      }
    }

    if (lower === "tron") {
      if (TronWeb.isAddress(wallet)) {
        return next();
      } else {
        return res
          .status(400)
          .json({ message: "Wallet address not valid (Tron)" });
      }
    }

    if (ethers.isAddress(wallet)) {
      return next();
    } else {
      return res
        .status(400)
        .json({ message: "Wallet address not valid (EVM)" });
    }
  } catch (err) {
    next(err);
  }
}

export async function validateSol(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { tokenAddress } = req.body;
  const isValid = await isValidSolanaToken(tokenAddress);
  if (isValid) {
    next();
  } else {
    res.status(400).json({ message: "problem in solana " });
  }
}

export async function validateTron(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { tokenAddress } = req.body;
  const isValid: boolean = await isValidTronToken(tokenAddress);
  console.log(isValid);
  if (isValid) {
    return res.status(200).json({ message: "it is a valid torn token" });
  } else {
    res.status(400).json({ message: "Not a valid   tron address " });
  }
}
