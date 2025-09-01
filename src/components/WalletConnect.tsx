'use client'

import { useState } from 'react'
import { ethers } from 'ethers'

interface WalletConnectProps {
  onConnect: (address: string) => void
}

export default function WalletConnect({ onConnect }: WalletConnectProps) {
  const [isConnecting, setIsConnecting] = useState(false)
  const [error, setError] = useState<string>('')

  const connectWallet = async () => {
    setIsConnecting(true)
    setError('')

    try {
      // Check if MetaMask is installed
      if (typeof window.ethereum === 'undefined') {
        throw new Error('MetaMask is not installed. Please install MetaMask to continue.')
      }

      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      })

      if (accounts.length === 0) {
        throw new Error('No accounts found. Please connect your wallet.')
      }

      // Check if we're on DuckChain mainnet
      const chainId = await window.ethereum.request({ method: 'eth_chainId' })
      const DUCKCHAIN_CHAIN_ID = '0x15a9' // DuckChain mainnet chain ID (5545)
      
      if (chainId !== DUCKCHAIN_CHAIN_ID) {
        try {
          // Try to switch to DuckChain
          await window.ethereum.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: DUCKCHAIN_CHAIN_ID }],
          })
        } catch (switchError: any) {
          // If the chain hasn't been added to MetaMask, add it
          if (switchError.code === 4902) {
            await window.ethereum.request({
              method: 'wallet_addEthereumChain',
              params: [{
                chainId: DUCKCHAIN_CHAIN_ID,
                chainName: 'DuckChain Mainnet',
                rpcUrls: ['https://rpc.duckchain.io'],
                nativeCurrency: {
                  name: 'TON',
                  symbol: 'TON',
                  decimals: 18,
                },
                blockExplorerUrls: ['https://scan.duckchain.io'],
              }],
            })
          } else {
            throw switchError
          }
        }
      }

      const address = accounts[0]
      onConnect(address)
    } catch (err: any) {
      console.error('Wallet connection error:', err)
      setError(err.message || 'Failed to connect wallet')
    } finally {
      setIsConnecting(false)
    }
  }

  return (
    <div className="text-center">
      <button
        onClick={connectWallet}
        disabled={isConnecting}
        className="bg-gradient-to-r from-duck-400 to-duck-600 hover:from-duck-500 hover:to-duck-700 
                   text-white font-bold py-4 px-8 rounded-xl text-lg shadow-lg transform transition-all
                   duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed
                   disabled:transform-none"
      >
        {isConnecting ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Connecting...
          </span>
        ) : (
          '🦆 Connect Wallet to Start Quacking'
        )}
      </button>
      
      {error && (
        <div className="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          <p className="text-sm">{error}</p>
        </div>
      )}
      
      <p className="text-sm text-gray-500 mt-4">
        Make sure you're connected to DuckChain Mainnet (Chain ID: 5545)
      </p>
    </div>
  )
}

// Extend the Window interface to include ethereum
declare global {
  interface Window {
    ethereum?: any
  }
}
