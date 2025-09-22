"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateContract = validateContract;
exports.validateWallet = validateWallet;
const provider_1 = __importDefault(require("../utils/provider"));
const ethers_1 = require("ethers");
async function validateContract(req, res, next) {
    try {
        const { chain, address } = req.body;
        const provider = provider_1.default[chain.toLowerCase()];
        if (!provider)
            return res.status(400).json({ message: "Unsupported chain" });
        const code = await provider.getCode(address);
        console.log("Contract code:", code);
        if (code !== "0x") {
            next(); // ✅ Call next
        }
        else {
            res.status(400).json({ message: "Not a valid contract" });
        }
    }
    catch (err) {
        next(err);
    }
}
async function validateWallet(req, res, next) {
    try {
        const { wallet } = req.body;
        console.log("Wallet address:", wallet);
        if (ethers_1.ethers.isAddress(wallet)) {
            next(); // ✅ Call next
        }
        else {
            res.status(400).json({ message: "Wallet address not valid" });
        }
    }
    catch (err) {
        next(err);
    }
}
