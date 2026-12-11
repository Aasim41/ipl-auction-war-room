'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  User,
  Lock,
  Check,
  X,
  ArrowRight,
  Trash2,
  Trophy,
  Users,
  Plus,
  RotateCcw,
  KeyRound,
  Dice5
} from 'lucide-react'
import { useCampaignStore, UserProfile } from '../store/useCampaignStore'
import { getFranchise } from '../data/franchises'
import TeamLogo from './TeamLogo'
import { gameAudio, triggerGameHaptic } from '../lib/gameAudioAndHaptics'

const NAME_SUGGESTIONS = [
  'Tactical Maestro',
  'Captain Cool',
  'Sixer King',
  'Boundary Hunter',
  'Auction Shark',
  'Moneyball GM',
  'Master Strategist',
  'Powerplay Pro'
]

interface OnboardingAuthModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess?: () => void
  initialTab?: 'profile' | 'saves' | 'create' | 'switch'
  forceCreate?: boolean
}

export function OnboardingAuthModal({
  isOpen,
  onClose,
  onSuccess,
  initialTab = 'profile',
  forceCreate = false
}: OnboardingAuthModalProps) {
  const router = useRouter()
  const {
    profiles,
    currentUserId,
    currentUser,
    registerProfile,
    switchProfile,
    updateUserProfile,
    deleteProfile,
    campaigns,
    activeCampaignId,
    switchCampaign,
    resetCampaign
  } = useCampaignStore()

  const [mode, setMode] = useState<'profile' | 'saves' | 'create' | 'switch'>(
    forceCreate ? 'create' : initialTab
  )

  // New account form state
  const [gamerTag, setGamerTag] = useState('')
  const [pin, setPin] = useState('')

  // Edit profile state
  const [editGamerTag, setEditGamerTag] = useState('')
  const [editPin, setEditPin] = useState('')

  // Inline confirmations / PIN prompt
  const [pinPromptUser, setPinPromptUser] = useState<UserProfile | null>(null)
  const [pinPromptValue, setPinPromptValue] = useState('')
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)
  const [confirmResetId, setConfirmResetId] = useState<string | null>(null)

  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  useEffect(() => {
    if (isOpen) {
      setMode(forceCreate ? 'create' : initialTab)
      setErrorMsg('')
      setSuccessMsg('')
      setPinPromptUser(null)
      setPinPromptValue('')
      setConfirmDeleteId(null)
      setConfirmResetId(null)

      if (currentUser) {
        setEditGamerTag(currentUser.gamerTag || '')
        setEditPin(currentUser.pin || '')
      }
    }
  }, [isOpen, initialTab, forceCreate, currentUser])

  if (!isOpen) return null

  const profileList = Object.values(profiles)
  const myCampaigns = Object.values(campaigns).filter((c) => c.userId === currentUserId)

  const handleSuggestName = () => {
    gameAudio.playUiTap('light')
    triggerGameHaptic('light')
    const available = NAME_SUGGESTIONS.filter(
      (name) => !profileList.some((p) => p.gamerTag.toLowerCase() === name.toLowerCase())
    )
    const pool = available.length > 0 ? available : NAME_SUGGESTIONS
    const chosen = pool[Math.floor(Math.random() * pool.length)]
    const candidate = profileList.some((p) => p.gamerTag.toLowerCase() === chosen.toLowerCase())
      ? `${chosen} ${Math.floor(Math.random() * 90 + 10)}`
      : chosen
    setGamerTag(candidate)
  }

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')

    const result = registerProfile(gamerTag, '👑', pin, 'rcb')
    if (!result.success) {
      setErrorMsg(result.error || 'Failed to create account.')
      gameAudio.playTradeReject()
      triggerGameHaptic('heavy')
      return
    }

    gameAudio.playTradeDealSuccess()
    triggerGameHaptic('heavy')
    setGamerTag('')
    setPin('')
    if (onSuccess) onSuccess()
    onClose()
    router.push('/select-team')
  }

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    setSuccessMsg('')

    const result = updateUserProfile({
      gamerTag: editGamerTag,
      pin: editPin
    })

    if (!result.success) {
      setErrorMsg(result.error || 'Failed to update profile.')
      gameAudio.playTradeReject()
      triggerGameHaptic('medium')
      return
    }

    gameAudio.playUiTap('select')
    triggerGameHaptic('light')
    setSuccessMsg('Saved')
    setTimeout(() => setSuccessMsg(''), 2500)
  }

  const handleSelectProfile = (p: UserProfile) => {
    setErrorMsg('')
    if (p.id === currentUserId) return

    if (p.pin && p.pin.trim() !== '') {
      setPinPromptUser(p)
      setPinPromptValue('')
      return
    }

    const res = switchProfile(p.id)
    if (res.success) {
      gameAudio.playTradeDealSuccess()
      triggerGameHaptic('medium')
      if (onSuccess) onSuccess()
      onClose()
    } else {
      setErrorMsg(res.error || 'Failed to switch account.')
    }
  }

  const handleConfirmPinSwitch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!pinPromptUser) return

    const res = switchProfile(pinPromptUser.id, pinPromptValue)
    if (res.success) {
      gameAudio.playTradeDealSuccess()
      triggerGameHaptic('heavy')
      setPinPromptUser(null)
      if (onSuccess) onSuccess()
      onClose()
    } else {
      setErrorMsg(res.error || 'Incorrect PIN.')
      gameAudio.playTradeReject()
      triggerGameHaptic('heavy')
    }
  }

  const showCreateOnly = forceCreate || (mode === 'create' && !currentUser?.isCustom)

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm overflow-x-hidden select-none">
      <div className="relative w-full max-w-md bg-slate-950 border border-white/15 rounded-2xl p-4 sm:p-5 shadow-2xl text-slate-100 max-h-[90vh] overflow-y-auto">
        {/* Minimal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center justify-center shrink-0">
              <User size={16} />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-black text-white font-display truncate">
                {showCreateOnly ? 'Create Account' : currentUser?.gamerTag || 'Account'}
              </h3>
            </div>
          </div>

          {!forceCreate && (
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* 3 Clean Tabs (hidden during first-time account setup) */}
        {!showCreateOnly && (
          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-900 rounded-xl border border-white/10 mb-4">
            <button
              type="button"
              onClick={() => {
                setMode('profile')
                setErrorMsg('')
                setSuccessMsg('')
              }}
              className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                mode === 'profile' ? 'bg-amber-500 text-slate-950 font-black' : 'text-gray-400 hover:text-white'
              }`}
            >
              <User size={13} />
              <span>Profile</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('saves')
                setErrorMsg('')
                setSuccessMsg('')
              }}
              className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                mode === 'saves' ? 'bg-amber-500 text-slate-950 font-black' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Trophy size={13} />
              <span>Saves ({myCampaigns.length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('switch')
                setErrorMsg('')
                setSuccessMsg('')
              }}
              className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                mode === 'switch' || mode === 'create'
                  ? 'bg-amber-500 text-slate-950 font-black'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Users size={13} />
              <span>Accounts ({profileList.length})</span>
            </button>
          </div>
        )}

        {/* Inline Feedback */}
        {errorMsg && (
          <div className="p-2.5 mb-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-bold text-center">
            {errorMsg}
          </div>
        )}
        {successMsg && (
          <div className="p-2.5 mb-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold text-center">
            {successMsg}
          </div>
        )}

        {/* TAB 1: PROFILE (NAME, PIN, COMPACT RECORD) */}
        {mode === 'profile' && !showCreateOnly && (
          <form onSubmit={handleUpdateProfile} className="space-y-3.5">
            <div className="grid grid-cols-3 gap-2 text-center font-mono">
              <div className="p-2 rounded-xl bg-slate-900 border border-white/10">
                <span className="text-[9px] text-gray-400 uppercase block">Titles</span>
                <span className="text-xs font-black text-amber-400">
                  {currentUser?.careerStats?.titlesWon || 0}
                </span>
              </div>
              <div className="p-2 rounded-xl bg-slate-900 border border-white/10">
                <span className="text-[9px] text-gray-400 uppercase block">Matches</span>
                <span className="text-xs font-black text-white">
                  {currentUser?.careerStats?.matchesPlayed || 0}
                </span>
              </div>
              <div className="p-2 rounded-xl bg-slate-900 border border-white/10">
                <span className="text-[9px] text-gray-400 uppercase block">Wins</span>
                <span className="text-xs font-black text-emerald-400">
                  {currentUser?.careerStats?.matchesWon || 0}
                </span>
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-gray-300 block mb-1 uppercase tracking-wider">
                Manager Name
              </label>
              <div className="relative">
                <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  required
                  value={editGamerTag}
                  onChange={(e) => setEditGamerTag(e.target.value)}
                  className="w-full bg-slate-900 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-gray-300 block mb-1 uppercase tracking-wider">
                PIN (Optional)
              </label>
              <div className="relative">
                <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="password"
                  maxLength={6}
                  placeholder="Leave blank for no PIN"
                  value={editPin}
                  onChange={(e) => setEditPin(e.target.value)}
                  className="w-full bg-slate-900 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <Check size={14} />
              <span>Save</span>
            </button>
          </form>
        )}

        {/* TAB 2: SAVES */}
        {mode === 'saves' && !showCreateOnly && (
          <div className="space-y-3">
            <div className="space-y-2 max-h-64 overflow-y-auto pr-0.5">
              {myCampaigns.length === 0 ? (
                <div className="text-center py-6 text-gray-400 space-y-2.5">
                  <p className="text-xs">No saved campaigns yet.</p>
                  <Link
                    href="/select-team"
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-black"
                  >
                    <Plus size={13} />
                    <span>New Campaign</span>
                  </Link>
                </div>
              ) : (
                myCampaigns.map((c) => {
                  const f = getFranchise(c.teamId)
                  const isCurrent = c.id === activeCampaignId
                  const phaseLabels: Record<string, string> = {
                    trade: 'Trade',
                    retain_release: 'Squad',
                    mini_auction: 'Auction',
                    playing_xi: 'Matchday',
                    match: 'Matchday',
                    draft: 'Draft'
                  }

                  return (
                    <div
                      key={c.id}
                      className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 ${
                        isCurrent
                          ? 'bg-amber-500/10 border-amber-500/40'
                          : 'bg-slate-900 border-white/10'
                      }`}
                    >
                      <div
                        onClick={() => {
                          if (!isCurrent) {
                            switchCampaign(c.id)
                            gameAudio.playUiTap('select')
                            triggerGameHaptic('medium')
                            onClose()
                          }
                        }}
                        className="flex items-center gap-2.5 cursor-pointer flex-1 min-w-0"
                      >
                        <TeamLogo teamId={f.id} size={30} className="shrink-0" />
                        <div className="min-w-0">
                          <div className="text-xs font-black text-white flex items-center gap-1.5">
                            <span className="truncate">{f.short}</span>
                            {isCurrent && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500 text-slate-950 font-black">
                                ACTIVE
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-gray-400 font-mono truncate">
                            {phaseLabels[c.currentPhase] || c.currentPhase} • ₹{c.remainingPurse.toFixed(1)}Cr
                          </div>
                        </div>
                      </div>

                      {!isCurrent ? (
                        <button
                          type="button"
                          onClick={() => {
                            switchCampaign(c.id)
                            gameAudio.playUiTap('select')
                            triggerGameHaptic('medium')
                            onClose()
                          }}
                          className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] font-black cursor-pointer shrink-0"
                        >
                          Load
                        </button>
                      ) : confirmResetId === c.id ? (
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              resetCampaign(c.id)
                              setConfirmResetId(null)
                              onClose()
                              router.push('/trade')
                            }}
                            className="px-2 py-1 rounded-lg bg-rose-500 text-white text-[10px] font-black cursor-pointer"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmResetId(null)}
                            className="px-2 py-1 rounded-lg bg-white/10 text-gray-300 text-[10px] font-bold cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmResetId(c.id)}
                          className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-rose-500/20 text-gray-400 hover:text-rose-300 text-[10px] font-bold flex items-center gap-1 cursor-pointer shrink-0"
                        >
                          <RotateCcw size={11} />
                          <span>Reset</span>
                        </button>
                      )}
                    </div>
                  )
                })
              )}
            </div>

            {myCampaigns.length > 0 && (
              <Link
                href="/select-team"
                onClick={onClose}
                className="w-full py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <Plus size={13} className="text-amber-400" />
                <span>New Campaign</span>
              </Link>
            )}
          </div>
        )}

        {/* TAB 3: ACCOUNTS (LIST + QUICK CREATE LINK) */}
        {mode === 'switch' && !showCreateOnly && (
          <div className="space-y-3">
            {pinPromptUser ? (
              <form onSubmit={handleConfirmPinSwitch} className="p-3.5 rounded-xl bg-slate-900 border border-amber-500/40 space-y-3">
                <div className="flex items-center gap-2">
                  <KeyRound size={16} className="text-amber-400" />
                  <strong className="text-xs text-white">Enter PIN for {pinPromptUser.gamerTag}</strong>
                </div>

                <input
                  type="password"
                  autoFocus
                  maxLength={6}
                  placeholder="PIN"
                  value={pinPromptValue}
                  onChange={(e) => setPinPromptValue(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-center font-mono text-sm tracking-widest text-white focus:outline-none focus:border-amber-400"
                />

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setPinPromptUser(null)}
                    className="flex-1 py-2 rounded-xl bg-white/10 text-gray-300 text-xs font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-black cursor-pointer"
                  >
                    Unlock
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div className="space-y-2 max-h-56 overflow-y-auto pr-0.5">
                  {profileList.map((p) => {
                    const isCurrent = p.id === currentUserId
                    const userCamps = Object.values(campaigns).filter((c) => c.userId === p.id)

                    return (
                      <div
                        key={p.id}
                        className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 ${
                          isCurrent
                            ? 'bg-amber-500/10 border-amber-500/40'
                            : 'bg-slate-900 border-white/10'
                        }`}
                      >
                        <div
                          onClick={() => handleSelectProfile(p)}
                          className="flex items-center gap-2.5 cursor-pointer flex-1 min-w-0"
                        >
                          <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0">
                            <User size={15} />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-black text-white flex items-center gap-1.5">
                              <span className="truncate">{p.gamerTag}</span>
                              {p.pin && <Lock size={11} className="text-amber-400 shrink-0" />}
                            </div>
                            <div className="text-[10px] text-gray-400 font-mono">
                              {userCamps.length} saves
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {!isCurrent ? (
                            <button
                              type="button"
                              onClick={() => handleSelectProfile(p)}
                              className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] font-black cursor-pointer"
                            >
                              Switch
                            </button>
                          ) : (
                            <span className="text-[10px] font-mono text-emerald-400 font-bold px-1.5">
                              Active
                            </span>
                          )}

                          {profileList.length > 1 &&
                            (confirmDeleteId === p.id ? (
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => {
                                    deleteProfile(p.id)
                                    setConfirmDeleteId(null)
                                  }}
                                  className="px-2 py-1 rounded-lg bg-rose-500 text-white text-[10px] font-black cursor-pointer"
                                >
                                  Delete
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="px-2 py-1 rounded-lg bg-white/10 text-gray-300 text-[10px] font-bold cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(p.id)}
                                className="p-1.5 rounded-lg bg-white/5 hover:bg-rose-500/20 text-gray-500 hover:text-rose-300 cursor-pointer"
                                aria-label={`Delete ${p.gamerTag}`}
                              >
                                <Trash2 size={13} />
                              </button>
                            ))}
                        </div>
                      </div>
                    )
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMode('create')
                    setErrorMsg('')
                    setSuccessMsg('')
                  }}
                  className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Plus size={14} className="text-amber-400" />
                  <span>New Account</span>
                </button>
              </>
            )}
          </div>
        )}

        {/* CREATE ACCOUNT (MINIMAL ONBOARDING) */}
        {(mode === 'create' || showCreateOnly) && (
          <form onSubmit={handleRegister} className="space-y-3.5">
            <div>
              <label className="text-[11px] font-bold text-gray-300 block mb-1 uppercase tracking-wider flex items-center justify-between">
                <span>Manager Name</span>
                <button
                  type="button"
                  onClick={handleSuggestName}
                  className="text-[10px] text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer font-normal"
                >
                  <Dice5 size={12} />
                  <span>Suggest</span>
                </button>
              </label>
              <div className="relative">
                <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-400" />
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={gamerTag}
                  onChange={(e) => setGamerTag(e.target.value)}
                  className="w-full bg-slate-900 border border-white/15 rounded-xl pl-9 pr-3 py-2.5 text-xs font-bold text-white focus:outline-none focus:border-amber-400 placeholder:text-gray-500"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-gray-300 block mb-1 uppercase tracking-wider">
                PIN (Optional)
              </label>
              <div className="relative">
                <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="password"
                  maxLength={6}
                  placeholder="Leave blank for instant login"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  className="w-full bg-slate-900 border border-white/15 rounded-xl pl-9 pr-3 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-amber-400 placeholder:text-gray-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <span>Continue</span>
              <ArrowRight size={14} />
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
