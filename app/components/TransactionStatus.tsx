"use client";

import { motion } from 'framer-motion';

interface TransactionStatusProps {
  status: 'pending' | 'success' | 'error';
  txHash?: string | null;
  error?: string | null;
}

export default function TransactionStatus({ status, txHash, error }: TransactionStatusProps) {
  return (
    <div className="p-4 rounded-lg bg-white shadow">
      {status === 'pending' && (
        <motion.div 
          className="flex items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#ADD8E6] mr-3"></div>
          <p className="font-semibold">Transaction pending...</p>
        </motion.div>
      )}
      
      {status === 'success' && (
        <motion.div 
          className="text-green-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p className="font-semibold">✅ Transaction successful!</p>
          {txHash && (
            <p className="mt-2 text-sm">
              TX Hash: <a 
                href={`https://etherscan.io/tx/${txHash}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#ADD8E6] underline"
              >
                {txHash.slice(0, 10)}...{txHash.slice(-8)}
              </a>
            </p>
          )}
        </motion.div>
      )}
      
      {status === 'error' && (
        <motion.div 
          className="text-red-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p className="font-semibold">❌ Transaction failed</p>
          {error && <p className="mt-2">{error}</p>}
        </motion.div>
      )}
    </div>
  );
}
