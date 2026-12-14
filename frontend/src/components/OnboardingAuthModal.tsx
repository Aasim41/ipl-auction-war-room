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
  Dice5,
  Pencil,
  ChevronLeft
} from 'lucide-react'
import { useCampaignStore, UserProfile } from '../store/useCampaignStore'
import { getFranchise } from '../data/franchises'
import TeamLogo from './TeamLogo'
import { gameAudio, triggerGameHaptic } from '../lib/gameAudioAndHaptics'
import { useSwipeTabs, SwipeableTabPanel } from './SwipeableTabPanel'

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

type ModalTab = 'saves' | 'create' | 'switch'

function normalizeTab(tab?: 'profile' | 'saves' | 'create' | 'switch', forceCreate?: boolean): ModalTab {
  if (forceCreate) return 'create'
  if (tab === 'saves') return 'saves'
  if (tab === 'create') return 'create'
  return 'switch'
}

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
  initialTab = 'switch',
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

  const [mode, setMode] = useState<ModalTab>(() => normalizeTab(initialTab, forceCreate))

  // New account form state
  const [gamerTag, setGamerTag] = useState('')
  const [pin, setPin] = useState('')

  // Inline edit state for active account
  const [isEditingActive, setIsEditingActive] = useState(false)
  const [editGamerTag, setEditGamerTag] = useState('')
  const [editPin, setEditPin] = useState('')

  // Inline confirmations / PIN prompt
  const [pinPromptUser, setPinPromptUser] = useState<UserProfile | null>(null)
  const [pinPromptValue, setPinPromptValue] = useState('')
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)
  const [confirmResetId, setConfirmResetId] = useState<string | null>(null)

  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const authTabKey: 'switch' | 'saves' = mode === 'saves' ? 'saves' : 'switch'
  const authSwipe = useSwipeTabs<'switch' | 'saves'>(
    ['switch', 'saves'],
    authTabKey,
    (next) => {
      setMode(next)
      setErrorMsg('')
      setSuccessMsg('')
    },
    Boolean(forceCreate || !isOpen)
  )

  useEffect(() => {
    if (isOpen) {
      setMode(normalizeTab(initialTab, forceCreate))
      setErrorMsg('')
      setSuccessMsg('')
      setPinPromptUser(null)
      setPinPromptValue('')
      setConfirmDeleteId(null)
      setConfirmResetId(null)
      setIsEditingActive(false)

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
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('auctionxi_show_guide_after_onboarding', '1')
    }
    if (onSuccess) onSuccess()
    onClose()
    router.push('/select-mode')
  }

  const handleUpdateAccount = (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    setSuccessMsg('')

    const result = updateUserProfile({
      gamerTag: editGamerTag,
      pin: editPin
    })

    if (!result.success) {
      setErrorMsg(result.error || 'Failed to update account.')
      gameAudio.playTradeReject()
      triggerGameHaptic('medium')
      return
    }

    gameAudio.playUiTap('select')
    triggerGameHaptic('light')
    setIsEditingActive(false)
    setSuccessMsg('Updated')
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
                {showCreateOnly ? 'Create Account' : currentUser?.gamerTag || 'Accounts'}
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

        {/* 2 Clean Tabs: Accounts & Saves */}
        {!showCreateOnly && (
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-900 rounded-xl border border-white/10 mb-4">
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
              <span>Accounts</span>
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
          </div>
        )}

        {/* Inline feedback */}
        {errorMsg && (
          <div className="mb-3 px-3 py-2 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs font-semibold">
            {errorMsg}
          </div>
        )}
        {successMsg && (
          <div className="mb-3 px-3 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs font-semibold flex items-center gap-1.5">
            <Check size={14} />
            <span>{successMsg}</span>
          </div>
        )}

        <SwipeableTabPanel tabKey={mode} controller={authSwipe}>
        {/* TAB 1: ACCOUNTS (NAME, SWITCH, EDIT, NEW ACCOUNT) */}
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
                <div className="space-y-2 max-h-64 overflow-y-auto pr-0.5">
                  {profileList.map((p) => {
                    const isCurrent = p.id === currentUserId
                    const userCamps = Object.values(campaigns).filter((c) => c.userId === p.id)

                    return (
                      <div
                        key={p.id}
                        className={`p-2.5 rounded-xl border ${
                          isCurrent
                            ? 'bg-amber-500/10 border-amber-500/40'
                            : 'bg-slate-900 border-white/10'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div
                            onClick={() => handleSelectProfile(p)}
                            className={`flex items-center gap-2.5 flex-1 min-w-0 ${!isCurrent ? 'cursor-pointer' : ''}`}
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
                                {userCamps.length} saves • {p.careerStats?.titlesWon || 0} titles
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
                              <>
                                <span className="text-[10px] font-mono text-emerald-400 font-bold px-1">
                                  Active
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setIsEditingActive((prev) => !prev)
                                    setEditGamerTag(p.gamerTag || '')
                                    setEditPin(p.pin || '')
                                    setErrorMsg('')
                                    setSuccessMsg('')
                                  }}
                                  className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                                    isEditingActive
                                      ? 'bg-amber-500 text-slate-950'
                                      : 'bg-white/10 hover:bg-white/15 text-gray-300 hover:text-white'
                                  }`}
                                  aria-label="Edit account name"
                                  title="Rename / PIN"
                                >
                                  <Pencil size={12} />
                                </button>
                              </>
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

                        {/* Inline Account Rename & PIN Form */}
                        {isCurrent && isEditingActive && (
                          <form onSubmit={handleUpdateAccount} className="mt-2.5 pt-2.5 border-t border-white/10 space-y-2">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <input
                                type="text"
                                required
                                value={editGamerTag}
                                onChange={(e) => setEditGamerTag(e.target.value)}
                                placeholder="Account name"
                                className="w-full bg-slate-950 border border-white/15 rounded-lg px-2.5 py-1.5 text-xs font-bold text-white focus:outline-none focus:border-amber-400"
                              />
                              <input
                                type="password"
                                maxLength={6}
                                value={editPin}
                                onChange={(e) => setEditPin(e.target.value)}
                                placeholder="PIN (optional)"
                                className="w-full bg-slate-950 border border-white/15 rounded-lg px-2.5 py-1.5 text-xs font-mono text-white focus:outline-none focus:border-amber-400"
                              />
                            </div>
                            <div className="flex justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => setIsEditingActive(false)}
                                className="px-2.5 py-1 rounded-lg bg-white/10 text-gray-300 text-[11px] font-bold cursor-pointer"
                              >
                                Cancel
                              </button>
                              <button
                                type="submit"
                                className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] font-black flex items-center gap-1 cursor-pointer"
                              >
                                <Check size={12} />
                                <span>Save</span>
                              </button>
                            </div>
                          </form>
                        )}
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

        {/* TAB 2: SAVES */}
        {mode === 'saves' && !showCreateOnly && (
          <div className="space-y-3">
            <div className="space-y-2 max-h-64 overflow-y-auto pr-0.5">
              {myCampaigns.length === 0 ? (
                <div className="text-center py-6 text-gray-400 space-y-2.5">
                  <p className="text-xs">No saved campaigns yet.</p>
                  <Link
                    href="/select-mode"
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
                            <span className={`text-[8px] px-1.5 py-0.2 rounded font-mono font-bold ${
                              c.mode === 'scratch_inception'
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                : 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                            }`}>
                              {c.mode === 'scratch_inception' ? 'DRAFT' : 'OFFICIAL'}
                            </span>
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
                              router.push(c.mode === 'scratch_inception' ? '/draft' : '/trade')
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
                href="/select-mode"
                onClick={onClose}
                className="w-full py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <Plus size={13} className="text-amber-400" />
                <span>New Campaign</span>
              </Link>
            )}
          </div>
        )}

        {/* CREATE ACCOUNT (MINIMAL ONBOARDING) */}
        {(mode === 'create' || showCreateOnly) && (
          <form onSubmit={handleRegister} className="space-y-3.5">
            {!showCreateOnly && (
              <button
                type="button"
                onClick={() => {
                  setMode('switch')
                  setErrorMsg('')
                }}
                className="text-xs font-bold text-gray-400 hover:text-white flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft size={14} />
                <span>Back to Accounts</span>
              </button>
            )}

            <div>
              <label className="text-[11px] font-bold text-gray-300 block mb-1 uppercase tracking-wider flex items-center justify-between">
                <span>Account Name</span>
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
        </SwipeableTabPanel>
      </div>
    </div>
  )
}
