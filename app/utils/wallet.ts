'use client'

import { createWeb3Modal, defaultConfig } from '@web3modal/ethers'
import { ethers } from 'ethers'

// Get projectId from environment variable or use demo projectId
const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || '89797cb5-48c0-4c57-81a6-e819859284d1'

const metadata = {
  name: 'EVM Airdrop Claimer',
  description: 'Claim your crypto rewards',
  url: typeof window !== 'undefined' ? window.location.origin : 'https://evm-airdrop-claimer.vercel.app',
  icons: ['https://avatars.githubusercontent.com/u/37784886']
}

const chains = [
  {
    chainId: 1,
    name: 'Ethereum',
    currency: 'ETH',
    explorerUrl: 'https://etherscan.io',
    rpcUrl: 'https://cloudflare-eth.com'
  },
  {
    chainId: 56,
    name: 'BNB Smart Chain',
    currency: 'BNB',
    explorerUrl: 'https://bscscan.com',
    rpcUrl: 'https://bsc-dataseed.binance.org'
  },
  {
    chainId: 137,
    name: 'Polygon',
    currency: 'MATIC',
    explorerUrl: 'https://polygonscan.com',
    rpcUrl: 'https://polygon-rpc.com'
  },
  {
    chainId: 42161,
    name: 'Arbitrum One',
    currency: 'ETH',
    explorerUrl: 'https://arbiscan.io',
    rpcUrl: 'https://arb1.arbitrum.io/rpc'
  }
]

const ethersConfig = defaultConfig({
  metadata,
  enableEIP6963: true,
  enableInjected: true,
  enableCoinbase: true,
  rpcUrl: 'https://cloudflare-eth.com',
  defaultChainId: 1
})

// Initialize Web3Modal
let modal: ReturnType<typeof createWeb3Modal> | null = null

export function initializeWeb3Modal() {
  if (typeof window === 'undefined') return null
  
  if (!modal) {
    modal = createWeb3Modal({
      ethersConfig,
      projectId,
      chains,
      enableAnalytics: false,
      enableOnramp: false
    })
  }
  
  return modal
}

export async function connectWallet() {
  try {
    if (typeof window === 'undefined') {
      throw new Error('Window is not defined')
    }

    const web3Modal = initializeWeb3Modal()
    if (!web3Modal) {
      throw new Error('Web3Modal not initialized')
    }

    await web3Modal.open()
    
    // Wait a bit for wallet selection
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const walletProvider = web3Modal.getWalletProvider()
    if (!walletProvider) {
      throw new Error('No wallet provider found')
    }

    const provider = new ethers.BrowserProvider(walletProvider as any)
    const signer = await provider.getSigner()
    const address = await signer.getAddress()

    return { address, provider, signer }
  } catch (error) {
    console.error('Wallet connection error:', error)
    throw error
  }
}

export async function disconnectWallet() {
  try {
    const web3Modal = initializeWeb3Modal()
    if (!web3Modal) return

    const walletProvider = web3Modal.getWalletProvider()
    if (walletProvider && typeof (walletProvider as any).disconnect === 'function') {
      await (walletProvider as any).disconnect()
    }
    await web3Modal.close()
  } catch (error) {
    console.error('Failed to disconnect wallet:', error)
  }
}
