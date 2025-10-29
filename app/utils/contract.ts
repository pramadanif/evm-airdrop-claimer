import { ethers } from 'ethers';

const CONTRACT_ADDRESS = '0x...'; // Replace with actual address
const CONTRACT_ABI: any[] = []; // Replace with actual ABI

export const checkEligibility = async (address: string) => {
  const provider = new ethers.JsonRpcProvider('https://mainnet.infura.io/v3/YOUR_KEY');
  const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
  return await contract.isEligible(address);
};

export const claimAirdrop = async (signer: ethers.Signer) => {
  const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  const tx = await contract.claim();
  return tx.wait();
};
