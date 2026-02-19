import { ethers } from "ethers";
import abi from "../contracts/MyNFT.json";

export function getReadContract() {
  const provider = new ethers.JsonRpcProvider(
    process.env.NEXT_PUBLIC_RPC_URL
  );

  return new ethers.Contract(
    process.env.NEXT_PUBLIC_CONTRACT_ADDRESS!,
    abi,
    provider
  );
}

export async function getWriteContract() {
  if (!(window as any).ethereum) {
    throw new Error("Wallet not found");
  }

  const provider = new ethers.BrowserProvider(
    (window as any).ethereum
  );

  const signer = await provider.getSigner();

  return new ethers.Contract(
    process.env.NEXT_PUBLIC_CONTRACT_ADDRESS!,
    abi,
    signer
  );
}
