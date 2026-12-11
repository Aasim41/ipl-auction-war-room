'use client'

import Link from 'next/link'
import { ArrowLeft, Compass, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center px-4 py-16 text-white">
      <div className="max-w-md w-full p-6 sm:p-8 rounded-2xl bg-slate-900/90 border border-white/10 shadow-xl text-center space-y-5">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
          <Compass size={28} />
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400 block">
            Error 404
          </span>
          <h1 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white">
            Page Not Found
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
            The screen you requested is not part of the IPL War Room or has been moved.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
          <Link
            href="/"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
          >
            <Home size={14} />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/playing-xi"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-white/10 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Matchday Hub</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
