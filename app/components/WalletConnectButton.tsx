"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import { connectWallet, initializeWeb3Modal } from "@/utils/wallet";

interface WalletConnectButtonProps {
  onConnect: (address: string) => void;
  className?: string;
}

export default function WalletConnectButton({ onConnect, className }: WalletConnectButtonProps) {
  useEffect(() => {
    // Initialize Web3Modal when component mounts
    if (typeof window !== 'undefined') {
      initializeWeb3Modal();
    }
  }, []);

  const handleConnect = async () => {
    try {
      const { address } = await connectWallet();
      onConnect(address);
    } catch (error) {
      console.error("Connection failed:", error);
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={
        className ||
        "bg-[#ADD8E6] text-gray-800 font-bold py-3 px-6 rounded-lg shadow-lg"
      }
      onClick={handleConnect}
    >
      Connect Wallet
    </motion.button>
  );
}
