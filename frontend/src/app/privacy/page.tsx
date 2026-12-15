import Link from 'next/link'
import { ArrowLeft, ShieldCheck } from 'lucide-react'

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-[100dvh] bg-slate-950 text-slate-200 px-4 py-10 flex items-center justify-center">
      <div className="max-w-xl w-full rounded-2xl border border-white/10 bg-slate-900/80 p-6 sm:p-8 space-y-5 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-black text-white">
              Privacy Policy — IPL Manager
            </h1>
            <p className="text-xs text-slate-400">Effective: December 2026</p>
          </div>
        </div>

        <div className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <p>
            <strong className="text-white">IPL Manager</strong> is an offline-first cricket franchise and match simulator. We do not collect, transmit, sell, or share any personal data on external servers.
          </p>
          <p>
            <strong className="text-white">Local Storage Only:</strong> Manager profiles, campaign saves, auction squads, and match statistics are stored strictly on your device using local app storage. You can delete them at any time by clearing app data or uninstalling the app.
          </p>
          <p>
            <strong className="text-white">Permissions:</strong> Optional notification permission is used solely to deliver local matchday reminders generated on your device. No third-party ad SDKs, analytics trackers, or external account logins are used.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Game</span>
        </Link>
      </div>
    </div>
  )
}
