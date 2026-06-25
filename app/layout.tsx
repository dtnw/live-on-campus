import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Link from 'next/link'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Live on Campus',
  description: 'Discover what\'s happening on your campus today',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 min-h-screen flex flex-col`}>
        <header className="bg-cyan-400 shadow-sm sticky top-0 z-20">
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/" className="text-xl font-extrabold tracking-tight text-white hover:text-cyan-100 transition-colors">
              🎓 Live on Campus
            </Link>
            <nav className="flex items-center gap-5 text-sm">
              <Link href="/" className="font-medium text-white hover:text-cyan-100 transition-colors hidden sm:block">
                Events
              </Link>
              <Link href="/admin" className="font-medium text-white hover:text-cyan-100 transition-colors hidden sm:block">
                Organisers
              </Link>
              <Link
                href="/admin"
                className="bg-yellow-400 text-gray-900 px-4 py-1.5 rounded-full font-bold hover:bg-yellow-300 transition-colors text-sm"
              >
                + Add Event
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="bg-white border-t border-gray-200 py-5 text-center text-sm text-gray-400">
          © 2026 Live on Campus — Your university event hub
        </footer>
      </body>
    </html>
  )
}
