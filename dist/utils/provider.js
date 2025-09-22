"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ethers_1 = require("ethers");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const providers = {
    ethereum: new ethers_1.ethers.JsonRpcProvider(process.env.ETH_RPC_URL),
    bsc: new ethers_1.ethers.JsonRpcProvider(process.env.BNB_RPC_URL),
    polygon: new ethers_1.ethers.JsonRpcProvider(process.env.POLYGON_RPC_URL),
    avalanche: new ethers_1.ethers.JsonRpcProvider(process.env.AVALANCHE_RPC_URL),
    cronos: new ethers_1.ethers.JsonRpcProvider(process.env.CRONOS_RPC_URL),
    arbitrum: new ethers_1.ethers.JsonRpcProvider(process.env.ARBITRUM_RPC_URL),
    base: new ethers_1.ethers.JsonRpcProvider(process.env.BASE_RPC_URL),
    pulsechain: new ethers_1.ethers.JsonRpcProvider(process.env.PULSECHAIN_RPC_URL),
};
console.log(providers);
exports.default = providers;
