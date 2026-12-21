'use client';

import React, { useState, useEffect } from 'react';
import { Zap, X, ArrowRight, ArrowLeft, Check, Star, Lock } from 'lucide-react';
import { formatPlayerInitial } from '../lib/nameFormatter';
import { getDetailedPlayerRole } from '../lib/bowlerClassification';
import { gameAudio, triggerGameHaptic } from '../lib/gameAudioAndHaptics';

export interface ImpactActivePlayerItem {
  name: string;
  role?: string;
  is_overseas?: boolean;
  runs?: number;
  overs?: string;
  isAtCrease?: boolean;
  isDismissed?: boolean;
  isActiveMidOverBowler?: boolean;
}

interface ImpactSubModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmSub: (outPlayerName: string, inPlayerName: string, inPlayerObj: any) => void;
  activePlayers: ImpactActivePlayerItem[];
  benchPlayers: Array<any>;
  preferredImpactId?: string;
  teamShort?: string;
  teamColor: string;
}

export function ImpactPlayerSubModal({
  isOpen,
  onClose,
  onConfirmSub,
  activePlayers,
  benchPlayers,
  preferredImpactId,
  teamShort = 'MY XI',
  teamColor,
}: ImpactSubModalProps) {
  const [step, setStep] = useState<'out' | 'in'>('out');
  const [selectedOutPlayer, setSelectedOutPlayer] = useState<string | null>(null);
  const [selectedInPlayer, setSelectedInPlayer] = useState<any | null>(null);

  useEffect(() => {
    if (isOpen) {
      setStep('out');
      setSelectedOutPlayer(null);
      setSelectedInPlayer(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const outObj = activePlayers.find((p) => p.name === selectedOutPlayer) || null;
  const currentOverseasCount = activePlayers.filter((p) => Boolean(p.is_overseas)).length;
  const outWasOverseas = Boolean(outObj?.is_overseas);

  // Pin user's pre-selected 12th Man at the top of the bench list
  const sortedBench = [...benchPlayers].sort((a, b) => {
    if (preferredImpactId) {
      if (a.player_id === preferredImpactId && b.player_id !== preferredImpactId) return -1;
      if (b.player_id === preferredImpactId && a.player_id !== preferredImpactId) return 1;
    }
    return (Number(b.Power_Index) || 75) - (Number(a.Power_Index) || 75);
  });

  const handleConfirm = () => {
    if (!selectedOutPlayer || !selectedInPlayer) return;
    gameAudio.unlockAudio();
    gameAudio.playSirenSting();
    gameAudio.playConfettiFanfare();
    triggerGameHaptic('heavy');
    onConfirmSub(selectedOutPlayer, selectedInPlayer.name, selectedInPlayer);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[1050] flex items-center justify-center p-3 sm:p-5 bg-slate-950/85 animate-fadeIn">
      <div className="w-full max-w-lg bg-slate-900 border-2 border-amber-400/50 rounded-3xl p-4 sm:p-6 shadow-2xl flex flex-col gap-3.5 text-white max-h-[88vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between pb-2.5 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-9 h-9 rounded-xl text-slate-950 flex items-center justify-center font-black shrink-0"
              style={{ backgroundColor: teamColor || '#fbbf24' }}
            >
              <Zap size={18} className="text-white" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-black font-display text-white uppercase tracking-wide truncate">
                {teamShort} Impact Player Sub (12th Man)
              </h3>
              <p className="text-[10.5px] text-gray-400 font-mono">
                {step === 'out'
                  ? `Step 1 of 2 • Choose player from ${teamShort} XI to Sub OUT`
                  : `Step 2 of 2 • Choose ${teamShort} Bench player to Sub IN`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-gray-400 hover:text-white transition-all cursor-pointer shrink-0"
          >
            <X size={16} />
          </button>
        </div>

        {/* 2-Step Indicator Pills */}
        <div className="grid grid-cols-2 gap-2 shrink-0 text-[10.5px] font-mono font-bold">
          <button
            type="button"
            onClick={() => setStep('out')}
            className={`px-3 py-1.5 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
              step === 'out'
                ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                : 'bg-slate-950/70 border-emerald-500/40 text-emerald-300'
            }`}
          >
            <span>1. Sub OUT ({teamShort})</span>
            {selectedOutPlayer && <Check size={13} className="text-emerald-400 shrink-0" />}
          </button>
          <button
            type="button"
            disabled={!selectedOutPlayer}
            onClick={() => selectedOutPlayer && setStep('in')}
            className={`px-3 py-1.5 rounded-xl border flex items-center justify-between transition-all ${
              !selectedOutPlayer
                ? 'opacity-40 bg-slate-950/40 border-white/10 text-gray-500 cursor-not-allowed'
                : step === 'in'
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 cursor-pointer'
                : 'bg-slate-950/70 border-white/15 text-gray-300 cursor-pointer'
            }`}
          >
            <span>2. Sub IN (Bench)</span>
            {selectedInPlayer && <Check size={13} className="text-emerald-400 shrink-0" />}
          </button>
        </div>

        {/* Step Content */}
        <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
          {step === 'out' ? (
            <>
              {activePlayers.map((p) => {
                const blockedReason = p.isAtCrease
                  ? 'AT CREASE'
                  : p.isDismissed
                  ? 'OUT'
                  : p.isActiveMidOverBowler
                  ? 'MID-OVER'
                  : null;
                const isBlocked = Boolean(blockedReason);
                const isSelected = selectedOutPlayer === p.name;

                return (
                  <button
                    key={p.name}
                    type="button"
                    disabled={isBlocked}
                    onClick={() => {
                      setSelectedOutPlayer(p.name);
                      setSelectedInPlayer(null);
                      triggerGameHaptic('light');
                      setStep('in');
                    }}
                    className={`w-full p-2.5 rounded-xl border text-xs transition-all flex items-center justify-between gap-2 text-left ${
                      isBlocked
                        ? 'bg-white/5 border-white/5 opacity-45 cursor-not-allowed text-gray-400'
                        : isSelected
                        ? 'bg-rose-500/20 border-rose-400 text-white font-bold cursor-pointer'
                        : 'bg-slate-950/75 border-white/10 text-gray-200 hover:border-rose-400/60 hover:bg-rose-950/20 cursor-pointer'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold truncate">{formatPlayerInitial(p.name)}</span>
                        {p.is_overseas && (
                          <span className="text-[8px] px-1 rounded bg-sky-500/20 text-sky-300 font-mono">OS</span>
                        )}
                        {blockedReason && (
                          <span className="text-[8px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono font-bold">
                            {blockedReason}
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-gray-400 font-mono mt-0.5">
                        {p.role || 'Player'}
                        {typeof p.runs === 'number' && p.runs > 0 ? ` • ${p.runs}r` : ''}
                        {p.overs && p.overs !== '0.0' ? ` • ${p.overs} ov` : ''}
                      </div>
                    </div>

                    {!isBlocked && (
                      <span className="px-2.5 py-1 rounded-lg bg-rose-500/20 border border-rose-400/40 text-rose-200 text-[10px] font-black shrink-0 inline-flex items-center gap-1">
                        Sub Out <ArrowRight size={11} />
                      </span>
                    )}
                  </button>
                );
              })}
            </>
          ) : (
            <>
              {sortedBench.length === 0 ? (
                <div className="p-5 text-center text-xs text-gray-400 bg-slate-950/60 rounded-2xl border border-white/10">
                  No reserve players available on {teamShort}&apos;s bench.
                </div>
              ) : (
                sortedBench.map((bp) => {
                  const isPreferred = preferredImpactId && bp.player_id === preferredImpactId;
                  const hitsOsCap = Boolean(bp.is_overseas) && !outWasOverseas && currentOverseasCount >= 4;
                  const isSelected = selectedInPlayer?.name === bp.name;

                  return (
                    <button
                      key={bp.player_id || bp.name}
                      type="button"
                      disabled={hitsOsCap}
                      onClick={() => {
                        setSelectedInPlayer(bp);
                        triggerGameHaptic('light');
                      }}
                      className={`w-full p-2.5 rounded-xl border text-xs transition-all flex items-center justify-between gap-2 text-left ${
                        hitsOsCap
                          ? 'bg-white/5 border-white/5 opacity-40 cursor-not-allowed text-gray-500'
                          : isSelected
                          ? 'bg-emerald-500/20 border-emerald-400 text-white font-bold shadow-sm cursor-pointer ring-1 ring-emerald-400/50'
                          : 'bg-slate-950/75 border-white/10 text-gray-200 hover:border-emerald-400/50 hover:bg-emerald-950/20 cursor-pointer'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-bold truncate">{formatPlayerInitial(bp.name)}</span>
                          {bp.is_overseas && (
                            <span className="text-[8px] px-1 rounded bg-sky-500/20 text-sky-300 font-mono">OS</span>
                          )}
                          {isPreferred && (
                            <span className="text-[8px] px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 border border-amber-400/40 font-mono font-black inline-flex items-center gap-0.5">
                              <Star size={8} /> 12TH MAN
                            </span>
                          )}
                          {hitsOsCap && (
                            <span className="text-[8px] px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono inline-flex items-center gap-0.5">
                              <Lock size={8} /> 4/4 OS LIMIT
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-gray-400 font-mono mt-0.5">
                          {getDetailedPlayerRole(bp)}
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-amber-300 shrink-0 font-bold">
                        PI {bp.Power_Index || 80}
                      </span>
                    </button>
                  );
                })
              )}
            </>
          )}
        </div>

        {/* Swap Preview Strip */}
        {selectedOutPlayer && (
          <div className="p-2.5 rounded-2xl bg-slate-950 border border-white/15 flex items-center justify-between gap-2 text-xs shrink-0">
            <div className="text-left min-w-0 flex-1">
              <span className="text-[9px] uppercase font-mono text-rose-400 block">Sub Out</span>
              <strong className="text-white truncate block">{formatPlayerInitial(selectedOutPlayer)}</strong>
            </div>
            <ArrowRight size={16} className="text-amber-400 shrink-0" />
            <div className="text-right min-w-0 flex-1">
              <span className="text-[9px] uppercase font-mono text-emerald-400 block">Sub In</span>
              <strong className="text-emerald-300 truncate block">
                {selectedInPlayer ? formatPlayerInitial(selectedInPlayer.name) : 'Choose from bench...'}
              </strong>
            </div>
          </div>
        )}

        {/* Footer Buttons */}
        <div className="flex items-center gap-2 pt-1 shrink-0">
          {step === 'in' ? (
            <button
              type="button"
              onClick={() => setStep('out')}
              className="py-2.5 px-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-gray-200 font-bold text-xs uppercase cursor-pointer transition-all inline-flex items-center gap-1"
            >
              <ArrowLeft size={13} /> Back
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-gray-300 font-bold text-xs uppercase cursor-pointer transition-all"
            >
              Cancel
            </button>
          )}
          <button
            type="button"
            onClick={handleConfirm}
            disabled={!selectedOutPlayer || !selectedInPlayer}
            className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow-xl disabled:opacity-30 disabled:cursor-not-allowed active:scale-95 transition-all"
          >
            <Zap size={14} className="text-slate-950" />
            <span>Confirm & Activate Impact Sub</span>
          </button>
        </div>
      </div>
    </div>
  );
}
