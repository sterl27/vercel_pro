import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Musaix Pro | Agentic Creative OS',
  description: 'Deterministic audio intelligence and agentic orchestration framework.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>{children}</body>
    </html>
  )
}
