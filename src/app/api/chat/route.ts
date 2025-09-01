import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { ethers } from 'ethers'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
})

interface ChatRequest {
  message: string
  walletAddress: string
  mode: 'oracle' | 'meme' | 'dev'
  freeTimeRemaining: number
}

// Intent classification prompt
const INTENT_CLASSIFICATION_PROMPT = `You are an AI assistant that classifies user queries about DuckChain blockchain. 

Classify the following query into one of these intents:
- onchain_balance: Questions about wallet balances, token holdings, transaction history
- dao_summary: Questions about DAO proposals, governance, voting
- defi_info: Questions about liquidity pools, staking, DeFi protocols, yield farming
- fun_meme: Casual conversation, jokes, memes, fun questions
- general_ai: Technical questions, explanations, general knowledge

Respond with ONLY the intent name, nothing else.

Query: "{query}"`

// DuckScan API functions
async function fetchWalletBalance(address: string) {
  try {
    const response = await fetch(`${process.env.DUCKSCAN_API_URL}?module=account&action=balance&address=${address}`)
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching wallet balance:', error)
    return null
  }
}

async function fetchTokenBalance(address: string, contractAddress: string) {
  try {
    const response = await fetch(
      `${process.env.DUCKSCAN_API_URL}?module=account&action=tokenbalance&contractaddress=${contractAddress}&address=${address}`
    )
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching token balance:', error)
    return null
  }
}

// Intent handlers
async function handleOnchainBalance(query: string, walletAddress: string, mode: 'oracle' | 'meme' | 'dev') {
  // Extract wallet address from query if present
  const addressMatch = query.match(/0x[a-fA-F0-9]{40}/)
  const targetAddress = addressMatch ? addressMatch[0] : walletAddress

  // Fetch balance data
  const balance = await fetchWalletBalance(targetAddress)
  const duckBalance = await fetchTokenBalance(targetAddress, process.env.DUCK_TOKEN_CONTRACT!)

  let response = ''
  
  if (mode === 'meme') {
    response = `🦆 Quack! Let me check that wallet for you...\n\n`
  } else if (mode === 'dev') {
    response = `// Wallet Balance Query\n// Target Address: ${targetAddress}\n\n`
  } else {
    response = `🔮 Oracle reveals wallet information:\n\n`
  }

  if (balance && balance.result) {
    const ethBalance = ethers.formatEther(balance.result)
    response += `💰 Native TON Balance: ${parseFloat(ethBalance).toFixed(4)} TON\n`
  }

  if (duckBalance && duckBalance.result) {
    const tokenBalance = ethers.formatEther(duckBalance.result)
    response += `🪙 DUCK Token Balance: ${parseFloat(tokenBalance).toFixed(4)} DUCK\n`
  }

  response += `\n📊 Address: ${targetAddress.slice(0, 6)}...${targetAddress.slice(-4)}`

  if (mode === 'meme') {
    response += `\n\n🦆 Hope your bags are full, anon! Quack quack! 💎🙌`
  }

  return response
}

async function handleDAOSummary(query: string, mode: 'oracle' | 'meme' | 'dev') {
  if (mode === 'meme') {
    return `🏛️ Quack! DAO stuff is serious business, but let me break it down duck-style:\n\n🦆 The DuckChain DAO is where all the important decisions happen! Think of it as a big pond where all the ducks vote on what direction to swim.\n\n📊 Unfortunately, I don't have access to live proposal data right now, but you can check out the latest governance action on the DuckChain explorer!\n\n🗳️ Remember: Every duck's vote counts! Quack democracy at its finest! 🦆✨`
  } else if (mode === 'dev') {
    return `// DAO Query Handler\n// Note: Live DAO data integration pending\n\n/* \n * DAO Contract Integration Required:\n * - Governance contract address\n * - Proposal state queries\n * - Voting power calculations\n * - Execution timelock status\n */\n\nFor now, check DuckScan for the latest governance activities.`
  } else {
    return `🏛️ DAO Governance Information:\n\nThe DuckChain DAO enables community governance for protocol decisions. While I don't have access to live proposal data in this demo, the system supports:\n\n• Proposal creation and voting\n• Treasury management decisions\n• Protocol parameter updates\n• Community fund allocation\n\nFor the latest proposals, visit the DuckChain governance portal.`
  }
}

async function handleDeFiInfo(query: string, mode: 'oracle' | 'meme' | 'dev') {
  if (mode === 'meme') {
    return `🌊 Quack! Time for some DeFi talk! 💰\n\n🦆 The DuckChain DeFi ecosystem is where the magic happens! Think of it as a big pond where ducks can:\n\n💧 Swim in liquidity pools (and earn fees!)\n🥩 Stake their DUCK for rewards\n📈 Trade on DEXes\n🔄 Yield farm like there's no tomorrow\n\nSadly, I can't fetch live pool data right now, but check DuckScan for the juiciest APRs! 🦆💎\n\nRemember: DYOR (Do Your Own Quacking)! 🚀`
  } else if (mode === 'dev') {
    return `// DeFi Protocol Integration\n// TODO: Implement live data fetching\n\n/*\n * Required integrations:\n * - DEX liquidity pool contracts\n * - Staking reward calculations\n * - TVL and volume metrics\n * - Yield farming APR calculations\n */\n\n// Example: Fetching pool data\n// const poolData = await contract.getPoolInfo(poolId)\n\nFor live DeFi metrics, query the DuckChain explorer API directly.`
  } else {
    return `💰 DeFi Information:\n\nDuckChain supports a growing DeFi ecosystem including:\n\n🔄 Decentralized Exchanges (DEXes)\n💧 Liquidity Pools with yield farming\n🥩 DUCK token staking rewards\n🎯 Lending and borrowing protocols\n\nFor real-time TVL, APR, and pool information, please check the DuckChain explorer or official DeFi protocol interfaces.`
  }
}

async function handleGeneralAI(query: string, mode: 'oracle' | 'meme' | 'dev') {
  const modePrompts: Record<'oracle' | 'meme' | 'dev', string> = {
    oracle: "You are the Duck Oracle, a wise and knowledgeable blockchain assistant. Provide helpful, accurate information in a professional tone with occasional duck emojis.",
    meme: "You are a fun, meme-loving duck who knows about blockchain but keeps things light and entertaining. Use duck puns, emojis, and casual language.",
    dev: "You are a technical developer assistant focused on blockchain development. Provide detailed technical explanations with code examples when relevant."
  }

  try {
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20240620',
      max_tokens: 1000,
      messages: [{
        role: 'user',
        content: `${modePrompts[mode]}\n\nUser question: ${query}`
      }]
    })

    return message.content[0].type === 'text' ? message.content[0].text : 'Sorry, I could not process that request.'
  } catch (error) {
    console.error('Anthropic API error:', error)
    return mode === 'meme' 
      ? '🦆 Oops! My duck brain had a glitch. Try asking again!'
      : 'Sorry, I encountered an error processing your request.'
  }
}

export async function POST(request: NextRequest) {
  try {
    const { message, walletAddress, mode, freeTimeRemaining }: ChatRequest = await request.json()

    // Check if user has free time remaining
    if (freeTimeRemaining <= 0) {
      return NextResponse.json({
        error: 'Free session expired. Please pay 10 DUCK tokens to continue or subscribe for unlimited access.',
        freeTimeRemaining: 0
      })
    }

    // Classify intent using Anthropic
    const intentMessage = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20240620',
      max_tokens: 50,
      messages: [{
        role: 'user',
        content: INTENT_CLASSIFICATION_PROMPT.replace('{query}', message)
      }]
    })

    const intent = intentMessage.content[0].type === 'text' 
      ? intentMessage.content[0].text.trim().toLowerCase()
      : 'general_ai'

    let response: string

    // Route to appropriate handler based on intent
    switch (intent) {
      case 'onchain_balance':
        response = await handleOnchainBalance(message, walletAddress, mode)
        break
      case 'dao_summary':
        response = await handleDAOSummary(message, mode)
        break
      case 'defi_info':
        response = await handleDeFiInfo(message, mode)
        break
      case 'fun_meme':
      case 'general_ai':
      default:
        response = await handleGeneralAI(message, mode)
        break
    }

    // Simulate time consumption (subtract 10 seconds per query)
    const newFreeTime = Math.max(0, freeTimeRemaining - 10)

    return NextResponse.json({
      response,
      intent,
      freeTimeRemaining: newFreeTime
    })

  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json({
      error: 'Internal server error. Please try again.',
    }, { status: 500 })
  }
}
