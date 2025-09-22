import { Request, Response } from "express";
import * as blockchainModel from "../models/blockchainModel";

export const getNativeBalance = async (req: Request, res: Response) => {
    try {
        const { chain, wallet } = req.body;
        console.log(`${chain} ${wallet}`)
        if (!chain || !wallet) return res.status(400).json({ error: "Missing chain or wallet" });
        
        const balance = await blockchainModel.getNativeBalance(chain, wallet);
        
        res.json({ chain, wallet, balance });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const getERC20Balance = async (req: Request, res: Response) => {
    try {
        const { chain, wallet, tokenAddress, decimals } = req.body;
        if (!chain || !wallet || !tokenAddress) return res.status(400).json({ error: "Missing parameters" });
     
        const balance = await blockchainModel.getERC20Balance(chain, wallet, tokenAddress);
        res.json({ chain, wallet, tokenAddress, balance });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};



