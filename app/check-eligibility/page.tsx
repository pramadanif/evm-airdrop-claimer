"use client";

import { useState } from 'react';
import WalletConnectButton from '@/components/WalletConnectButton';
import { motion } from 'framer-motion';
import { checkEligibility } from '@/utils/contract';

export default function CheckEligibilityPage() {
  const [address, setAddress] = useState<string | null>(null);
  const [isEligible, setIsEligible] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);

  const handleWalletConnect = (addr: string) => {
    setAddress(addr);
  };

  const handleCheckEligibility = async () => {
    if (!address) return;
    setLoading(true);
    try {
      const eligible = await checkEligibility(address);
      setIsEligible(eligible);
    } catch (error) {
      console.error('Error checking eligibility:', error);
      setIsEligible(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[70vh] max-w-3xl mx-auto text-center">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 rounded-3xl border border-white/10" />
      <div className="relative p-8 md:p-12">
        <motion.h1 
          className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Eligibility Check
        </motion.h1>
        <p className="text-white/70 mb-8">Connect your wallet and we’ll run non-custodial checks across networks.</p>

        {!address ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <WalletConnectButton onConnect={handleWalletConnect} className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-full shadow-lg" />
          </motion.div>
        ) : (
          <div>
            <p className="mb-4 text-white/70">Connected: <span className="text-white">{address}</span></p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-white text-gray-900 font-semibold rounded-full shadow disabled:opacity-50"
              onClick={handleCheckEligibility}
              disabled={loading}
            >
              {loading ? 'Checking…' : 'Check Eligibility'}
            </motion.button>

            {isEligible !== null && (
              <motion.div 
                className="mt-8 p-6 rounded-2xl bg-white/5 border border-white/10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <p className="text-lg font-semibold">
                  {isEligible ? '✅ You are eligible!' : '❌ Not eligible for this drop.'}
                </p>
                {isEligible && (
                  <p className="mt-2 text-white/80">
                    Continue to the <a href="/claim" className="underline decoration-indigo-400">Claim</a> page to receive your rewards.
                  </p>
                )}
              </motion.div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
