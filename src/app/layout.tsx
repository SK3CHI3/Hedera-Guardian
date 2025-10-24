import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Carbon Guardian - African Carbon Credit Platform',
  description: 'Monitor tree-planting and mangrove restoration projects, tokenize carbon credits, and trade offsets for African communities.',
  keywords: ['carbon credits', 'tree planting', 'mangrove restoration', 'Africa', 'Kenya', 'blockchain', 'Hedera'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-background">
          {children}
        </div>
      </body>
    </html>
  )
}
