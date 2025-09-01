# 🦆 QuackGPT - The Duck Oracle

> *Your AI-powered companion for the DuckChain ecosystem*

An intelligent dApp that combines cutting-edge AI with DuckChain blockchain integration, featuring intent classification, real-time data fetching, and a playful duck-themed interface.

![DuckChain](https://img.shields.io/badge/DuckChain-Mainnet-yellow?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![Anthropic](https://img.shields.io/badge/Anthropic-Claude-orange?style=for-the-badge)

## 🌟 Overview

QuackGPT is more than just a chatbot—it's your personal oracle for the DuckChain ecosystem. Whether you need blockchain data, want to understand DAO proposals, or just want to have a fun conversation about crypto, QuackGPT has you covered with three distinct personality modes.

### 🎯 Key Features

| Feature | Description |
|---------|-------------|
| 🤖 **AI-Powered Intent Classification** | Uses Anthropic Claude to understand what you're asking |
| 🔗 **Real-time Blockchain Data** | Live wallet balances, transactions, and DeFi metrics |
| 🏛️ **DAO Intelligence** | Governance proposals and voting insights |
| 💰 **DUCK Token Integration** | Monetization through native token payments |
| 🦆 **Three Personality Modes** | Oracle (serious), Meme (fun), Dev (technical) |
| ⏰ **Free Daily Sessions** | 2 minutes free per wallet per day |
| 🔐 **Secure Wallet Connection** | MetaMask integration with DuckChain mainnet |

## 🚀 Quick Start

### Prerequisites

- **Node.js 18+** - [Download here](https://nodejs.org/)
- **MetaMask** - Browser extension for wallet connection
- **Anthropic API Key** - [Get yours here](https://console.anthropic.com/)

### Installation

1. **Clone the repository**
\`\`\`bash
git clone https://github.com/your-username/quackgpt.git
cd quackgpt
\`\`\`

2. **Install dependencies**
\`\`\`bash
npm install
\`\`\`

3. **Environment setup**
\`\`\`bash
cp .env.local.example .env.local
\`\`\`

Edit `.env.local`:
\`\`\`env
# Required: Your Anthropic API key
ANTHROPIC_API_KEY=sk-ant-api03-your-key-here

# DuckChain Configuration (pre-configured)
DUCK_TOKEN_CONTRACT=0xdA65892eA771d3268610337E9964D916028B7dAD
DUCKSCAN_API_URL=https://scan.duckchain.io/api
DUCKCHAIN_RPC_URL=https://rpc.duckchain.io
\`\`\`

4. **Start development server**
\`\`\`bash
npm run dev
\`\`\`

5. **Open in browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🌐 DuckChain Network Setup

Add DuckChain mainnet to MetaMask with these details:

\`\`\`
Network Name: DuckChain Mainnet
RPC URL: https://rpc.duckchain.io
Chain ID: 5545 (0x15a9)
Currency Symbol: TON
Block Explorer: https://scan.duckchain.io
\`\`\`

Or click "Connect Wallet" in the app for automatic setup!

## 🎮 How to Use

### 1. Connect Your Wallet
- Click "🦆 Connect Wallet to Start Quacking"
- Approve MetaMask connection
- Switch to DuckChain mainnet (automatic)

### 2. Choose Your Mode
- **� Oracle Mode**: Professional blockchain insights
- **😂 Meme Mode**: Fun, casual conversation with duck puns
- **⚡ Dev Mode**: Technical documentation and code examples

### 3. Start Chatting
Try these example queries:

\`\`\`
"What's my wallet balance?"
"Tell me about proposal #5"
"How much liquidity is in the DUCK/TON pool?"
"What is yield farming?" (in dev mode)
"/meme" (switch to meme mode)
\`\`\`

## 💰 Monetization Model

### Free Tier
- **2 minutes** per wallet per day
- Full access to all features
- Resets daily at midnight UTC

### Pay-per-Query
- **10 DUCK tokens** = 5 additional queries
- Perfect for occasional users
- Instant activation

### Subscription Plans
- **Weekly**: 100 DUCK tokens
- **Monthly**: 300 DUCK tokens
- **Unlimited** queries during subscription period

## 🏗️ Architecture

### Tech Stack
\`\`\`
Frontend:     Next.js 14 + TypeScript + TailwindCSS
AI Engine:    Anthropic Claude 3.5 Sonnet
Blockchain:   Ethers.js + DuckChain integration
Wallet:       MetaMask + WalletConnect
APIs:         DuckScan Explorer API
\`\`\`

### Project Structure
\`\`\`
src/
├── app/
│   ├── api/chat/          # Chat API endpoint with intent routing
│   ├── globals.css        # Global styles and duck themes
│   ├── layout.tsx         # Root layout with metadata
│   └── page.tsx           # Landing page with wallet connection
├── components/
│   ├── ChatInterface.tsx  # Main chat UI with modes
│   ├── DuckLogo.tsx       # Animated SVG duck logo
│   └── WalletConnect.tsx  # MetaMask integration
\`\`\`

## 🔌 API Reference

### Chat Endpoint
\`\`\`typescript
POST /api/chat
Content-Type: application/json

{
  "message": "What's my balance?",
  "walletAddress": "0x123...",
  "mode": "oracle" | "meme" | "dev",
  "freeTimeRemaining": 120
}
\`\`\`

### Response Format
\`\`\`typescript
{
  "response": "🔮 Oracle reveals...",
  "intent": "onchain_balance",
  "freeTimeRemaining": 110
}
\`\`\`

### Intent Types
- `onchain_balance` - Wallet and token balances
- `dao_summary` - Governance and proposals
- `defi_info` - DeFi protocols and yields
- `fun_meme` - Casual conversation
- `general_ai` - Technical explanations

## 🛠️ Development

### Available Scripts
\`\`\`bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking
\`\`\`

### Environment Variables
| Variable | Description | Required |
|----------|-------------|----------|
| `ANTHROPIC_API_KEY` | Anthropic Claude API key | ✅ Yes |
| `DUCK_TOKEN_CONTRACT` | DUCK token contract address | No (preset) |
| `DUCKSCAN_API_URL` | DuckScan API endpoint | No (preset) |
| `DUCKCHAIN_RPC_URL` | DuckChain RPC URL | No (preset) |

### Adding New Intent Types

1. **Define intent in prompt** (`src/app/api/chat/route.ts`)
2. **Create handler function**
3. **Add to switch statement** in POST handler
4. **Test with different personality modes**

Example:
\`\`\`typescript
async function handleNewIntent(query: string, mode: PersonalityMode) {
  // Your implementation here
  return response
}
\`\`\`

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect repository to Vercel
3. Add environment variables in dashboard
4. Deploy automatically on push

### Other Platforms
Compatible with any platform supporting Node.js and Next.js:
- **Netlify**
- **Railway**
- **AWS Amplify**
- **DigitalOcean Apps**

### Production Checklist
- [ ] Set up production Anthropic API key
- [ ] Configure environment variables
- [ ] Test wallet connection on mainnet
- [ ] Verify DuckScan API access
- [ ] Set up monitoring and analytics

## 🔒 Security

- **API Key Protection**: Server-side only, never exposed to client
- **Wallet Security**: Non-custodial, users maintain full control
- **Input Validation**: All user inputs sanitized and validated
- **Rate Limiting**: Built-in session time limits
- **Error Handling**: Graceful fallbacks for all API failures

## 🤝 Contributing

We welcome contributions! Here's how to get started:

1. **Fork the repository**
2. **Create feature branch**: `git checkout -b feature/amazing-feature`
3. **Make your changes**
4. **Add tests** if applicable
5. **Commit changes**: `git commit -m 'Add amazing feature'`
6. **Push to branch**: `git push origin feature/amazing-feature`
7. **Open Pull Request**

### Development Guidelines
- Follow TypeScript best practices
- Use meaningful commit messages
- Add comments for complex logic
- Test on DuckChain mainnet before submitting

## 📊 Roadmap

### Phase 1 (Current) ✅
- [x] Basic chat interface
- [x] Wallet connection
- [x] Intent classification
- [x] Free session system

### Phase 2 (Next)
- [ ] On-chain payment processing
- [ ] Subscription smart contracts
- [ ] Advanced DeFi integrations
- [ ] Chat history persistence

### Phase 3 (Future)
- [ ] Multi-language support
- [ ] Mobile app version
- [ ] Advanced analytics dashboard
- [ ] Community features

## 🐛 Troubleshooting

### Common Issues

**"MetaMask not detected"**
- Install MetaMask browser extension
- Refresh the page after installation

**"Wrong network"**
- App will automatically prompt to switch/add DuckChain
- Manually add network using details above

**"API Error"**
- Check Anthropic API key in `.env.local`
- Verify API key has sufficient credits

**"Chat not responding"**
- Check browser console for errors
- Restart development server
- Verify all environment variables

### Getting Help

- **Documentation**: Check this README
- **Issues**: [GitHub Issues](https://github.com/your-username/quackgpt/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-username/quackgpt/discussions)
- **DuckChain**: [Official Discord](https://discord.gg/duckchain)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **DuckChain Team** - For the amazing blockchain infrastructure
- **Anthropic** - For Claude AI capabilities
- **Next.js Team** - For the incredible React framework
- **Community** - For feedback and contributions

## 🔗 Links

- **DuckChain Explorer**: https://scan.duckchain.io/
- **DuckChain Dev Hub**: https://diary.duckchain.io/2.-users-and-developers/2.3-developer-hub
- **DUCK Token**: 0xdA65892eA771d3268610337E9964D916028B7dAD
- **Live Demo**: [Coming Soon]

---

<div align="center">
  <strong>Built with 🦆 for the DuckChain ecosystem</strong>
  <br>
  <sub>Happy Quacking! 🎉</sub>
</div>
