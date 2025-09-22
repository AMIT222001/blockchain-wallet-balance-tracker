import providers from "../utils/provider";
import { NextFunction, Request, Response } from "express";
import { ethers } from "ethers";

export async function validateContract(req: Request, res: Response, next: NextFunction) {
    try {
        const { chain, address } = req.body;

        const provider = providers[chain.toLowerCase()];
        if (!provider) return res.status(400).json({ message: "Unsupported chain" });

        const code = await provider.getCode(address);
        console.log("Contract code:", code);

        if (code !== "0x") {
            next(); // ✅ Call next
        } else {
            res.status(400).json({ message: "Not a valid contract" });
        }
    } catch (err) {
        next(err);
    }
}

export async function validateWallet(req: Request, res: Response, next: NextFunction) {
    try {
        const { wallet } = req.body;

        console.log("Wallet address:", wallet);

        if (ethers.isAddress(wallet)) {
            next(); // ✅ Call next
        } else {
            res.status(400).json({ message: "Wallet address not valid" });
        }
    } catch (err) {
        next(err);
    }
}
