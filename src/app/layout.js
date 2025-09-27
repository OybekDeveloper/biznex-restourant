import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Bella Vista Restaurant - Fine Dining Excellence',
  description: 'Experience culinary artistry at Bella Vista. Premium fine dining with carefully crafted dishes and exceptional service.',
  keywords: 'restaurant, fine dining, gourmet, cuisine, food, menu',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-gray-900">
          {children}
        </div>
      </body>
    </html>
  )
}