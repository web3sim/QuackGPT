/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY,
    DUCK_TOKEN_CONTRACT: '0xdA65892eA771d3268610337E9964D916028B7dAD',
    DUCKSCAN_API_URL: 'https://scan.duckchain.io/api',
  },
}

module.exports = nextConfig
