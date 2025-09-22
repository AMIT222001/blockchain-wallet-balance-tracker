import { ethers } from "ethers";
import providers from "../utils/provider";

const ERC20_ABI = [
  "function balanceOf(address owner) view returns (uint256)",
  "function decimals() view returns (uint8)"
];



export async function getNativeBalance(chain: string, wallet: string) {
    const provider = providers[chain.toLowerCase()];
    console.log(providers[chain.toLowerCase()]);
    if (!provider) throw new Error("Unsupported chain");
    const balance = await provider.getBalance(wallet);
   
    return ethers.formatEther(balance);
}

export async function getERC20Balance(chain: string, wallet: string, tokenAddress: string) {
    const provider = providers[chain.toLowerCase()];
    if (!provider) throw new Error("Unsupported chain");

    const tokenContract = new ethers.Contract(tokenAddress, ERC20_ABI, provider);

    // fix wallet checksum
    const checksumAddress = ethers.getAddress(wallet.toLowerCase());

    const balance = await tokenContract.balanceOf(checksumAddress);

    let decimals = 18;
    try {
        decimals = await tokenContract.decimals();
    } catch {}

    return ethers.formatUnits(balance, decimals);
}
