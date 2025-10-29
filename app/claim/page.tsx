"use client";

import { useState } from 'react';
import WalletConnectButton from '@/components/WalletConnectButton';
import { claimAirdrop } from '@/utils/contract';
import TransactionStatus from '@/components/TransactionStatus';
import { ethers } from 'ethers';

export default function ClaimPage() {
  const [address, setAddress] = useState<string | null>(null);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [txStatus, setTxStatus] = useState<'pending' | 'success' | 'error' | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleWalletConnect = (addr: string) => {
    setAddress(addr);
  };

  const handleClaim = async () => {
    if (!address) return;
    setTxStatus('pending');
    setError(null);
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const tx = await claimAirdrop(signer);
      setTxHash(tx.transactionHash);
      setTxStatus('success');
    } catch (err) {
      console.error('Claim error:', err);
      setTxStatus('error');
      setError('Failed to claim airdrop. Please try again.');
    }
  };

  return (
    <div className="relative min-h-[70vh] max-w-3xl mx-auto text-center">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 rounded-3xl border border-white/10" />
      <div className="relative p-8 md:p-12">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent mb-4">
          Claim Rewards
        </h1>
        <p className="text-white/70 mb-8">Receive your Spacie rewards securely. Non-custodial, fast and beautiful.</p>

        {!address ? (
          <div>
            <WalletConnectButton onConnect={handleWalletConnect} className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-full shadow-lg" />
          </div>
        ) : (
          <div>
            <p className="mb-4 text-white/70">Connected: <span className="text-white">{address}</span></p>
            <button
              className="px-6 py-3 bg-white text-gray-900 font-semibold rounded-full shadow disabled:opacity-50"
              onClick={handleClaim}
              disabled={txStatus === 'pending'}
            >
              {txStatus === 'pending' ? 'Claiming…' : 'Claim Now'}
            </button>

            {txStatus && (
              <div className="mt-6">
                <TransactionStatus status={txStatus} txHash={txHash} error={error} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
