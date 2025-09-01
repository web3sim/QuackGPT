import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'QuackGPT - The Duck Oracle',
  description: 'AI-powered DuckChain oracle with intent classification and blockchain integration',
  keywords: ['DuckChain', 'AI', 'Oracle', 'Blockchain', 'DUCK', 'Web3'],
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: 'QuackGPT - The Duck Oracle',
    description: 'Your AI companion for the DuckChain ecosystem',
    type: 'website',
    images: [
      {
        url: '/favicon.svg',
        width: 32,
        height: 32,
        alt: 'QuackGPT Duck Logo',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'QuackGPT - The Duck Oracle',
    description: 'Your AI companion for the DuckChain ecosystem',
    images: ['/favicon.svg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-duck-50 to-duck-100">
          {children}
        </div>
      </body>
    </html>
  )
}
