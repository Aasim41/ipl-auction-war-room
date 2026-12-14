'use client';

import React, { useState, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { 
  Trophy, 
  Gavel, 
  Sparkles, 
  CheckCircle2, 
  Zap, 
  ArrowRight, 
  X,
  HelpCircle
} from 'lucide-react';
import { useCampaignStore } from '../store/useCampaignStore';
import { gameAudio, triggerGameHaptic } from '../lib/gameAudioAndHaptics';

interface GameModeSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMode?: (mode: 'official_season' | 'scratch_inception') => void;
}

export default function GameModeSelectionModal({ 
  isOpen, 
  onClose,
  onSelectMode 
}: GameModeSelectionModalProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { 
    getActiveCampaign, 
    createCampaign, 
    createScratchCampaign, 
    switchCampaign, 
    campaigns, 
    currentUser 
  } = useCampaignStore();
  
  const activeCampaign = getActiveCampaign();
  const currentMode = activeCampaign?.mode || (typeof window !== 'undefined' ? localStorage.getItem('auctionxi_preferred_game_mode') : null) || 'official_season';
  const [activeTab, setActiveTab] = useState<'official' | 'scratch'>(
    currentMode === 'scratch_inception' ? 'scratch' : 'official'
  );

  if (!isOpen) return null;

  const handleChooseOfficialMode = () => {
    gameAudio.playTradeDealSuccess();
    triggerGameHaptic('heavy');
    sessionStorage.setItem('auctionxi_game_mode_selected', 'official_season');
    localStorage.setItem('auctionxi_preferred_game_mode', 'official_season');

    if (onSelectMode) {
      onSelectMode('official_season');
    }

    onClose();

    // If already inside tournament pages, route to appropriate phase
    if (pathname !== '/') {
      const activeCamp = getActiveCampaign();
      if (activeCamp && activeCamp.mode === 'official_season') {
        const targetUrl = (activeCamp.currentPhase === 'playing_xi' || activeCamp.currentPhase === 'match')
          ? '/playing-xi'
          : activeCamp.currentPhase === 'mini_auction'
          ? '/auction'
          : activeCamp.currentPhase === 'retain_release'
          ? '/squad'
          : '/trade';
        router.push(targetUrl);
      } else {
        router.push('/');
      }
    }
  };

  const handleChooseScratchMode = () => {
    gameAudio.playConfettiFanfare();
    triggerGameHaptic('heavy');
    sessionStorage.setItem('auctionxi_game_mode_selected', 'scratch_inception');
    localStorage.setItem('auctionxi_preferred_game_mode', 'scratch_inception');

    if (onSelectMode) {
      onSelectMode('scratch_inception');
    }

    onClose();

    // If already inside tournament pages, route to draft
    if (pathname !== '/') {
      const activeCamp = getActiveCampaign();
      if (activeCamp && activeCamp.mode === 'scratch_inception') {
        const targetUrl = (activeCamp.currentPhase === 'playing_xi' || activeCamp.currentPhase === 'match')
          ? '/playing-xi'
          : activeCamp.currentPhase === 'mini_auction'
          ? '/auction'
          : '/draft';
        router.push(targetUrl);
      } else {
        router.push('/');
      }
    }
  };

  return (
    <div 
      className="fixed inset-0 z-[1000] bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn"
    >
      <div 
        className="relative w-full max-w-3xl bg-slate-900/95 border border-white/15 rounded-3xl p-4 sm:p-7 shadow-2xl flex flex-col gap-4 overflow-hidden my-auto max-h-[96vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="relative z-10 flex items-center justify-between pb-3 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-lg">
              <Trophy size={20} className="text-slate-950 fill-slate-950" />
            </div>
            <div>
              <h2 className="text-lg sm:text-2xl font-black font-display text-white">
                Choose Game Mode
              </h2>
              <p className="text-xs text-gray-400">Pick how you want to build your franchise</p>
            </div>
          </div>

          <button
            onClick={() => {
              gameAudio.playUiTap('select');
              onClose();
            }}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-gray-300 hover:text-white flex items-center justify-center cursor-pointer transition-all shrink-0"
            title="Close"
          >
            <X size={16} />
          </button>
        </div>

        {/* Mobile Segmented Toggle */}
        <div className="md:hidden flex items-center gap-1 bg-slate-950 p-1 rounded-2xl border border-white/10 shrink-0">
          <button
            onClick={() => {
              setActiveTab('official');
              gameAudio.playUiTap('select');
              triggerGameHaptic('light');
            }}
            className={`flex-1 py-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'official'
                ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-md font-bold'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Trophy size={14} />
            <span>Official Squads</span>
          </button>
          <button
            onClick={() => {
              setActiveTab('scratch');
              gameAudio.playUiTap('select');
              triggerGameHaptic('light');
            }}
            className={`flex-1 py-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'scratch'
                ? 'bg-emerald-500 text-slate-950 shadow-md font-bold'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Zap size={14} />
            <span>Build From Scratch</span>
          </button>
        </div>

        {/* The Two Modes Grid: Side-by-side on desktop, toggled on mobile */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-3.5 flex-1 overflow-y-auto pr-0.5">
          
          {/* ─── OPTION 1: OFFICIAL SQUADS ─── */}
          <div 
            className={`p-4 sm:p-5 rounded-3xl bg-slate-950/80 border border-amber-500/35 flex flex-col justify-between gap-4 shadow-xl transition-all ${
              activeTab === 'official' ? 'flex' : 'hidden md:flex'
            }`}
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                    <Trophy size={20} />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-white font-display">
                      Play Official Squads
                    </h3>
                    <p className="text-[11px] text-amber-300 font-medium">
                      2026/27 Retained Rosters • ₹125 Cr Cap
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed">
                Start with a franchise&apos;s real squad, swap stars in the trade window, release players to free purse, and patch gaps in the Mini-Auction.
              </p>

              {/* Clean Sequential Path */}
              <div className="space-y-1.5 text-xs text-gray-200 bg-slate-900/80 p-3 rounded-2xl border border-white/5">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="shrink-0 text-amber-400" />
                  <span>1. Trade Window across 10 teams</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="shrink-0 text-amber-400" />
                  <span>2. Retain &amp; Release to reclaim purse</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="shrink-0 text-amber-400" />
                  <span>3. Mini-Auction against rival bots</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="shrink-0 text-amber-400" />
                  <span>4. Select 12 &amp; play the 74-match season</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleChooseOfficialMode}
              className="w-full py-3 px-4 rounded-2xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer transition-all"
            >
              <span>Play Official Squads</span>
              <ArrowRight size={15} />
            </button>
          </div>

          {/* ─── OPTION 2: BUILD FROM SCRATCH / NEW TEAM DRAFT ─── */}
          <div 
            className={`p-4 sm:p-5 rounded-3xl bg-slate-950/80 border border-emerald-500/40 flex flex-col justify-between gap-4 shadow-xl transition-all ${
              activeTab === 'scratch' ? 'flex' : 'hidden md:flex'
            }`}
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-white font-display">
                      New Team Draft
                    </h3>
                    <p className="text-[11px] text-emerald-300 font-medium">
                      Build From Scratch • ₹120 Cr Cap
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed">
                Every franchise starts with zero players. Skip trades and retentions, draft 3 marquee icons first, then bid for all remaining DB players in the Mega Auction.
              </p>

              {/* Clean Sequential Path */}
              <div className="space-y-1.5 text-xs text-gray-200 bg-slate-900/80 p-3 rounded-2xl border border-white/5">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="shrink-0 text-emerald-400" />
                  <span>1. No Trade &amp; No Retain/Release needed</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap size={14} className="shrink-0 text-emerald-400" />
                  <span>2. 3-Round Foundation Draft (Icon, Marquee, Anchor)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap size={14} className="shrink-0 text-emerald-400" />
                  <span>3. ₹120 Cr Full DB Mega Auction</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap size={14} className="shrink-0 text-emerald-400" />
                  <span>4. Select 12 &amp; play the 74-match season</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleChooseScratchMode}
              className="w-full py-3 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg cursor-pointer transition-all"
            >
              <Sparkles size={15} />
              <span>Enter New Team Draft</span>
              <ArrowRight size={15} />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
