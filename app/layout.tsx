import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans'
})

export const metadata: Metadata = {
  title: 'Amanda LeGault · Building Your Legacy · Gulf Coast Real Estate',
  description: 'Amanda LeGault is a Gulf Coast real estate agent specializing in luxury residential, waterfront homes, and investment properties. American Dream TV Host. Keller Williams on the Water, Sarasota FL.',
  keywords: ['Amanda LeGault', 'Gulf Coast Real Estate', 'Sarasota Realtor', 'Tampa Bay Real Estate', 'Luxury Homes Florida', 'Waterfront Homes', 'Keller Williams', 'American Dream TV'],
  authors: [{ name: 'Amanda LeGault' }],
  openGraph: {
    title: 'Amanda LeGault · Building Your Legacy · Gulf Coast Real Estate',
    description: 'Gulf Coast real estate expert specializing in luxury residential, waterfront homes, and investment properties. American Dream TV Host.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-cream">
      <body className={`${plusJakarta.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
