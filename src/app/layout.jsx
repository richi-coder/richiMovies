import './globals.css'
import { Inter  } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], fallback: ['system-ui', 'monospace'] })

export const metadata = {
  title: 'richiTrailers',
  description: 'Discover and watch trailers for your favorite movies and TV shows.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
