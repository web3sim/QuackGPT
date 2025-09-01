'use client'

import { useState, useRef, useEffect } from 'react'
import DuckLogo from './DuckLogo'

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
  intent?: string
}

interface ChatInterfaceProps {
  walletAddress: string
  onDisconnect: () => void
  freeTimeRemaining: number
  setFreeTimeRemaining: (time: number) => void
}

export default function ChatInterface({ 
  walletAddress, 
  onDisconnect, 
  freeTimeRemaining, 
  setFreeTimeRemaining 
}: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: `🦆 **Welcome to QuackGPT - The Duck Oracle!** 🦆

Hello there, fellow DuckChain explorer! I'm your friendly AI oracle, ready to help you navigate the exciting world of DuckChain blockchain.

**What I can help you with:**
• 🔍 **Wallet Analysis** - Check balances, transactions, and token holdings
• 🏛️ **DAO Insights** - Understand governance proposals and voting
• 💰 **DeFi Intelligence** - Explore liquidity pools, staking, and yields
• 📊 **Blockchain Data** - Real-time information from DuckScan
• 🤖 **General Questions** - Technical explanations and blockchain knowledge

**Choose your personality mode:**
🔮 **Oracle Mode** - Professional blockchain insights
😂 **Meme Mode** - Fun and casual conversation
⚡ **Dev Mode** - Technical documentation and code

You have **2 minutes of free chat** per day. After that, you can pay with DUCK tokens or subscribe for unlimited access!

What would you like to know about DuckChain today? 🦆✨`,
      sender: 'bot',
      timestamp: new Date(),
    }
  ])
  const [inputText, setInputText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [currentMode, setCurrentMode] = useState<'oracle' | 'meme' | 'dev'>('oracle')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    // Timer for free session countdown
    if (freeTimeRemaining > 0) {
      const timer = setInterval(() => {
        setFreeTimeRemaining(Math.max(0, freeTimeRemaining - 1))
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [freeTimeRemaining, setFreeTimeRemaining])

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const handleModeChange = (mode: 'oracle' | 'meme' | 'dev') => {
    setCurrentMode(mode)
    const modeMessages = {
      oracle: '🔮 Oracle mode activated! Ready to provide serious blockchain insights.',
      meme: '😂 Meme mode activated! Let\'s have some fun while we quack about DuckChain!',
      dev: '⚡ Dev mode activated! Technical documentation and code examples incoming.'
    }
    
    addBotMessage(modeMessages[mode])
  }

  const addBotMessage = (text: string, intent?: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'bot',
      timestamp: new Date(),
      intent
    }
    setMessages(prev => [...prev, newMessage])
  }

  const handleSendMessage = async () => {
    if (!inputText.trim()) return

    // Check for mode commands
    if (inputText.startsWith('/')) {
      const command = inputText.toLowerCase()
      if (command === '/oracle') {
        handleModeChange('oracle')
        setInputText('')
        return
      } else if (command === '/meme') {
        handleModeChange('meme')
        setInputText('')
        return
      } else if (command === '/dev') {
        handleModeChange('dev')
        setInputText('')
        return
      }
    }

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
    }
    setMessages(prev => [...prev, userMessage])
    setInputText('')
    setIsTyping(true)

    try {
      // Call the chat API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: inputText,
          walletAddress,
          mode: currentMode,
          freeTimeRemaining
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to get response')
      }

      const data = await response.json()
      
      if (data.error) {
        addBotMessage(`❌ Error: ${data.error}`)
      } else {
        addBotMessage(data.response, data.intent)
        
        // Update free time remaining if provided
        if (data.freeTimeRemaining !== undefined) {
          setFreeTimeRemaining(data.freeTimeRemaining)
        }
      }
    } catch (error) {
      console.error('Chat error:', error)
      addBotMessage('🦆 Quack! Something went wrong. Please try again.')
    } finally {
      setIsTyping(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div className="bg-white shadow-lg p-4 border-b border-duck-200">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <DuckLogo className="w-10 h-10" />
            <div>
              <h1 className="text-xl font-bold text-duck-700">QuackGPT</h1>
              <p className="text-sm text-gray-500">Connected: {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Mode Selector */}
            <div className="flex space-x-2">
              <button
                onClick={() => handleModeChange('oracle')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  currentMode === 'oracle' 
                    ? 'bg-duck-500 text-white' 
                    : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                }`}
              >
                🔮 Oracle
              </button>
              <button
                onClick={() => handleModeChange('meme')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  currentMode === 'meme' 
                    ? 'bg-duck-500 text-white' 
                    : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                }`}
              >
                😂 Meme
              </button>
              <button
                onClick={() => handleModeChange('dev')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  currentMode === 'dev' 
                    ? 'bg-duck-500 text-white' 
                    : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                }`}
              >
                ⚡ Dev
              </button>
            </div>
            
            {/* Free Time Remaining */}
            <div className="text-sm">
              <span className={`font-medium ${freeTimeRemaining > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {freeTimeRemaining > 0 ? `⏰ ${formatTime(freeTimeRemaining)}` : '⏰ 0:00'}
              </span>
            </div>
            
            <button
              onClick={onDisconnect}
              className="text-gray-500 hover:text-gray-700 px-3 py-1 rounded"
            >
              Disconnect
            </button>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-w-4xl mx-auto w-full">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`chat-bubble ${message.sender}`}>
              <div className="whitespace-pre-wrap">{message.text}</div>
              <div className="text-xs opacity-70 mt-1">
                {message.timestamp.toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="chat-bubble bot">
              <div className="typing-indicator">
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Low Time Warning */}
      {freeTimeRemaining > 0 && freeTimeRemaining <= 30 && (
        <div className="bg-orange-100 border border-orange-400 p-3 mx-4 rounded-lg">
          <p className="text-orange-800 text-center text-sm">
            ⚠️ Only {freeTimeRemaining} seconds left in your free session! Consider subscribing for unlimited access.
          </p>
        </div>
      )}

      {/* Payment Notice */}
      {freeTimeRemaining === 0 && (
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300 mx-4 rounded-xl p-6 mb-4">
          <div className="text-center mb-6">
            <div className="text-3xl mb-2">⏰</div>
            <h3 className="text-xl font-bold text-yellow-800 mb-2">Free Session Expired!</h3>
            <p className="text-yellow-700">
              Your free 2 minutes are up! Choose how to continue quacking with the Duck Oracle:
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            {/* Pay Per Query */}
            <div className="bg-white rounded-lg p-4 border-2 border-yellow-200 hover:border-yellow-400 transition-all">
              <div className="text-center">
                <div className="text-2xl mb-2">🪙</div>
                <h4 className="font-bold text-lg mb-2">Pay Per Query</h4>
                <p className="text-gray-600 mb-4">Perfect for occasional use</p>
                <div className="text-2xl font-bold text-duck-600 mb-4">10 DUCK</div>
                <p className="text-sm text-gray-500 mb-4">Get 5 additional queries</p>
                <button 
                  className="w-full bg-duck-500 hover:bg-duck-600 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                  onClick={() => alert('🚧 Payment integration coming soon! For now, refresh the page to get more free time.')}
                >
                  Pay 10 DUCK
                </button>
              </div>
            </div>
            
            {/* Subscription */}
            <div className="bg-white rounded-lg p-4 border-2 border-duck-300 hover:border-duck-500 transition-all relative">
              <div className="absolute -top-2 -right-2 bg-duck-500 text-white text-xs px-2 py-1 rounded-full">
                Best Value
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">🎯</div>
                <h4 className="font-bold text-lg mb-2">Unlimited Access</h4>
                <p className="text-gray-600 mb-4">Chat as much as you want</p>
                <div className="space-y-2 mb-4">
                  <div className="text-lg font-bold text-duck-600">100 DUCK/week</div>
                  <div className="text-lg font-bold text-duck-600">300 DUCK/month</div>
                </div>
                <div className="space-y-2 mb-4">
                  <button 
                    className="w-full bg-duck-600 hover:bg-duck-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                    onClick={() => alert('🚧 Subscription coming soon! For now, refresh the page to get more free time.')}
                  >
                    Subscribe Weekly
                  </button>
                  <button 
                    className="w-full bg-duck-700 hover:bg-duck-800 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                    onClick={() => alert('🚧 Subscription coming soon! For now, refresh the page to get more free time.')}
                  >
                    Subscribe Monthly
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-6">
            <p className="text-sm text-gray-500 mb-2">
              💡 Tip: Payments are processed on-chain using DUCK tokens
            </p>
            <p className="text-xs text-gray-400">
              Contract: {process.env.NEXT_PUBLIC_DUCK_TOKEN_CONTRACT || '0xdA65...7dAD'}
            </p>
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="bg-white border-t border-duck-200 p-4">
        <div className="max-w-4xl mx-auto flex space-x-4">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything about DuckChain..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-duck-500"
            disabled={isTyping}
          />
          <button
            onClick={handleSendMessage}
            disabled={isTyping || !inputText.trim()}
            className="bg-duck-500 hover:bg-duck-600 disabled:bg-gray-300 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  )
}
