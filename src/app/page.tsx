'use client'

import { useState, useEffect } from 'react'
import WalletConnect from '@/components/WalletConnect'
import ChatInterface from '@/components/ChatInterface'
import DuckLogo from '@/components/DuckLogo'

export default function Home() {
  const [isConnected, setIsConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState<string>('')
  const [freeTimeRemaining, setFreeTimeRemaining] = useState(120) // 2 minutes in seconds

  useEffect(() => {
    // Check if wallet is already connected
    const savedAddress = localStorage.getItem('walletAddress')
    if (savedAddress) {
      setIsConnected(true)
      setWalletAddress(savedAddress)
    }
  }, [])

  const handleWalletConnect = (address: string) => {
    setIsConnected(true)
    setWalletAddress(address)
    localStorage.setItem('walletAddress', address)
  }

  const handleDisconnect = () => {
    setIsConnected(false)
    setWalletAddress('')
    localStorage.removeItem('walletAddress')
  }

  if (!isConnected) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Hero Section */}
          <div className="mb-12">
            <DuckLogo className="mx-auto mb-8 animate-float" />
            <h1 className="text-6xl font-bold mb-6 duck-gradient bg-clip-text text-transparent">
              QuackGPT
            </h1>
            <p className="text-2xl text-gray-600 mb-4">
              🦆 The Duck Oracle
            </p>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-8">
              Ask me anything about DuckChain! Get real-time blockchain data, 
              DAO insights, and AI-powered answers. Your personal oracle on the DuckChain.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="duck-card">
              <div className="text-3xl mb-4">🔗</div>
              <h3 className="font-bold text-lg mb-2">Blockchain Data</h3>
              <p className="text-gray-600">
                Real-time wallet balances, transactions, and DeFi metrics from DuckScan
              </p>
            </div>
            <div className="duck-card">
              <div className="text-3xl mb-4">🏛️</div>
              <h3 className="font-bold text-lg mb-2">DAO Intelligence</h3>
              <p className="text-gray-600">
                Get summaries and insights on governance proposals and voting
              </p>
            </div>
            <div className="duck-card">
              <div className="text-3xl mb-4">🤖</div>
              <h3 className="font-bold text-lg mb-2">AI Assistant</h3>
              <p className="text-gray-600">
                Powered by Claude AI for natural conversations and explanations
              </p>
            </div>
          </div>

          {/* Pricing Info */}
          <div className="bg-white rounded-xl p-6 mb-8 border-2 border-duck-200">
            <h3 className="text-xl font-bold mb-4">🎁 Free Daily Access</h3>
            <p className="text-gray-600 mb-4">
              2 minutes of free chat per wallet, every day!
            </p>
            <p className="text-sm text-gray-500">
              After that: Pay 10 DUCK per query or subscribe for unlimited access
            </p>
          </div>

          {/* Connect Wallet */}
          <WalletConnect onConnect={handleWalletConnect} />
          
          <div className="mt-8 text-sm text-gray-400">
            <p>Powered by DuckChain • DUCK Token: 0xdA65...7dAD</p>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <ChatInterface 
        walletAddress={walletAddress}
        onDisconnect={handleDisconnect}
        freeTimeRemaining={freeTimeRemaining}
        setFreeTimeRemaining={setFreeTimeRemaining}
      />
    </main>
  )
}
