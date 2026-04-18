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
        <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-20">
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold tracking-tight hover:text-indigo-200 transition-colors">
              🎓 Live on Campus
            </Link>
            <nav className="flex items-center gap-4 text-sm">
              <Link href="/" className="hover:text-indigo-200 transition-colors hidden sm:block">
                Events
              </Link>
              <Link
                href="/admin"
                className="bg-white text-indigo-700 px-3 py-1.5 rounded-full font-semibold hover:bg-indigo-50 transition-colors text-sm"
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
