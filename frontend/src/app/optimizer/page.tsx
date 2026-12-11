'use client';

import { useState } from 'react';
import { Zap, Settings2, SlidersHorizontal, Lock, ChevronDown, Globe, Home } from 'lucide-react';
import { usePlayerData, Player as MasterPlayer } from '../../lib/usePlayerData';
import { gameAudio, triggerGameHaptic } from '../../lib/gameAudioAndHaptics';

const ROLE_LABELS: Record<string, string> = {
  BAT: 'Batter',
  WK: 'Wicket-Keeper',
  AR: 'All-Rounder',
  BOWL: 'Bowler',
};

export default function OptimizerPage() {
  const { players } = usePlayerData();
  const [budget, setBudget] = useState(125);
  const [maxOverseas, setMaxOverseas] = useState(8);
  const [minBowlers, setMinBowlers] = useState(5);
  const [minWk, setMinWk] = useState(2);
  const [squadSize, setSquadSize] = useState(20);

  const [lockedPlayers, setLockedPlayers] = useState<MasterPlayer[]>([]);
  const [search, setSearch] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [optimizedSquad, setOptimizedSquad] = useState<MasterPlayer[] | null>(null);

  const handleOptimize = () => {
    const selected: MasterPlayer[] = [];
    const usedIds = new Set<string>();
    let spent = 0;
    let overseasCount = 0;
    let wkCount = 0;
    let bowlCount = 0;

    for (const lp of lockedPlayers) {
      if (selected.length >= squadSize) break;
      selected.push(lp);
      usedIds.add(lp.player_id);
      spent += lp.base_price;
      if (lp.is_overseas) overseasCount++;
      if (lp.role === 'WK') wkCount++;
      if (lp.role === 'BOWL' || lp.role === 'AR') bowlCount++;
    }

    const remaining = players
      .filter((p) => !usedIds.has(p.player_id))
      .sort((a, b) => (b.Power_Index / Math.max(1, b.base_price * 0.35)) - (a.Power_Index / Math.max(1, a.base_price * 0.35)));

    const tryPick = (p: MasterPlayer) => {
      if (selected.length >= squadSize) return false;
      if (usedIds.has(p.player_id)) return false;
      if (spent + p.base_price > budget) return false;
      if (p.is_overseas && overseasCount >= maxOverseas) return false;
      selected.push(p);
      usedIds.add(p.player_id);
      spent += p.base_price;
      if (p.is_overseas) overseasCount++;
      if (p.role === 'WK') wkCount++;
      if (p.role === 'BOWL' || p.role === 'AR') bowlCount++;
      return true;
    };

    for (const p of remaining) {
      if (wkCount >= minWk) break;
      if (p.role === 'WK') tryPick(p);
    }

    for (const p of remaining) {
      if (bowlCount >= minBowlers) break;
      if (p.role === 'BOWL' || p.role === 'AR') tryPick(p);
    }

    const byPower = [...remaining].sort((a, b) => b.Power_Index - a.Power_Index);
    for (const p of byPower) {
      if (selected.length >= squadSize) break;
      const slotsLeftAfter = squadSize - selected.length - 1;
      if (spent + p.base_price + slotsLeftAfter * 0.75 <= budget) {
        tryPick(p);
      }
    }

    const cheapestFirst = [...remaining].sort((a, b) => a.base_price - b.base_price);
    for (const p of cheapestFirst) {
      if (selected.length >= squadSize) break;
      tryPick(p);
    }

    setOptimizedSquad(selected);
    gameAudio.playPhaseLock();
    triggerGameHaptic('lock');
  };

  const toggleLockedPlayer = (player: MasterPlayer) => {
    gameAudio.playUiTap('select');
    triggerGameHaptic('light');
    if (lockedPlayers.find((p) => p.player_id === player.player_id)) {
      setLockedPlayers(lockedPlayers.filter((p) => p.player_id !== player.player_id));
    } else {
      setLockedPlayers([...lockedPlayers, player]);
    }
  };

  const filteredSearch = players
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .slice(0, 30);

  const totalCost = optimizedSquad ? optimizedSquad.reduce((sum, p) => sum + p.base_price, 0) : 0;
  const totalPower = optimizedSquad ? optimizedSquad.reduce((sum, p) => sum + Math.round(p.Power_Index), 0) : 0;

  const groupedSquad = optimizedSquad?.reduce((acc, player) => {
    const label = ROLE_LABELS[player.role] || player.role;
    if (!acc[label]) acc[label] = [];
    acc[label].push(player);
    return acc;
  }, {} as Record<string, MasterPlayer[]>);

  return (
    <div className="min-h-screen bg-transparent text-slate-100 px-4 sm:px-6 safe-page-top pb-16 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">
        <div className="w-full lg:w-1/3 p-5 sm:p-6 rounded-2xl bg-slate-900/90 border border-white/15 shadow-xl flex flex-col gap-5">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <div className="p-2 bg-amber-500/15 border border-amber-500/30 rounded-xl text-amber-400">
              <Settings2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-display font-black">Squad Builder</h1>
              <p className="text-[11px] text-gray-400">Find the strongest squad inside your cap</p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <div className="flex justify-between mb-1.5">
                <label className="text-xs text-slate-300 font-semibold flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" /> Total Budget
                </label>
                <span className="scoreboard-text text-amber-300 text-xs font-bold">₹{budget} Cr</span>
              </div>
              <input type="range" min="50" max="125" value={budget} onChange={(e) => setBudget(Number(e.target.value))} className="w-full accent-amber-500" />
            </div>

            <div>
              <div className="flex justify-between mb-1.5">
                <label className="text-xs text-slate-300 font-semibold">Max Overseas</label>
                <span className="scoreboard-text text-xs font-bold">{maxOverseas}</span>
              </div>
              <input type="range" min="1" max="8" value={maxOverseas} onChange={(e) => setMaxOverseas(Number(e.target.value))} className="w-full accent-amber-500" />
            </div>

            <div>
              <div className="flex justify-between mb-1.5">
                <label className="text-xs text-slate-300 font-semibold">Min Bowlers</label>
                <span className="scoreboard-text text-xs font-bold">{minBowlers}</span>
              </div>
              <input type="range" min="1" max="8" value={minBowlers} onChange={(e) => setMinBowlers(Number(e.target.value))} className="w-full accent-amber-500" />
            </div>

            <div>
              <div className="flex justify-between mb-1.5">
                <label className="text-xs text-slate-300 font-semibold">Min Wicket-Keepers</label>
                <span className="scoreboard-text text-xs font-bold">{minWk}</span>
              </div>
              <input type="range" min="1" max="4" value={minWk} onChange={(e) => setMinWk(Number(e.target.value))} className="w-full accent-amber-500" />
            </div>

            <div>
              <div className="flex justify-between mb-1.5">
                <label className="text-xs text-slate-300 font-semibold">Target Squad Size</label>
                <span className="scoreboard-text text-xs font-bold">{squadSize}</span>
              </div>
              <input type="range" min="15" max="25" value={squadSize} onChange={(e) => setSquadSize(Number(e.target.value))} className="w-full accent-amber-500" />
            </div>

            <div className="relative">
              <label className="text-xs text-slate-300 font-semibold flex items-center gap-1.5 mb-2">
                <Lock className="w-3.5 h-3.5 text-amber-400" /> Locked Players
              </label>

              <div
                className="bg-slate-950 border border-white/15 rounded-xl p-2.5 min-h-[2.75rem] cursor-text flex flex-wrap gap-1.5 items-center"
                onClick={() => setDropdownOpen(true)}
              >
                {lockedPlayers.map((p) => (
                  <span key={p.player_id} className="bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-md text-xs font-bold flex items-center gap-1 border border-amber-500/30">
                    {p.name}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLockedPlayer(p);
                      }}
                      className="hover:text-white ml-1 cursor-pointer"
                    >
                      &times;
                    </button>
                  </span>
                ))}
                <input
                  type="text"
                  className="bg-transparent border-none focus:outline-none flex-1 min-w-[100px] text-xs text-white"
                  placeholder={lockedPlayers.length === 0 ? 'Search to lock players...' : ''}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onFocus={() => setDropdownOpen(true)}
                />
                <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
              </div>

              {dropdownOpen && (
                <div className="absolute z-20 top-full mt-1 w-full bg-slate-900 border border-white/15 rounded-xl shadow-xl max-h-60 overflow-y-auto">
                  <div className="flex justify-end p-1.5 sticky top-0 bg-slate-900 border-b border-white/10">
                    <button type="button" onClick={() => setDropdownOpen(false)} className="text-xs text-slate-400 hover:text-white px-2 py-0.5 cursor-pointer">
                      Close
                    </button>
                  </div>
                  {filteredSearch.map((p) => {
                    const isLocked = lockedPlayers.some((lp) => lp.player_id === p.player_id);
                    return (
                      <div
                        key={p.player_id}
                        className={`p-2.5 hover:bg-white/10 cursor-pointer text-xs flex justify-between ${isLocked ? 'bg-amber-500/15 text-amber-300 font-bold' : ''}`}
                        onClick={() => toggleLockedPlayer(p)}
                      >
                        <span>{p.name}</span>
                        <span className="text-slate-400 font-mono">{p.role} • ₹{p.base_price}Cr</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleOptimize}
            className="mt-2 w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm uppercase tracking-wider game-tap flex justify-center items-center gap-2 cursor-pointer shadow-lg"
          >
            <Zap className="w-4 h-4" />
            <span>Build Optimal Squad</span>
          </button>
        </div>

        <div className="w-full lg:w-2/3 flex flex-col gap-5">
          {optimizedSquad ? (
            <div className="animate-tab-enter">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
                <div className="p-4 rounded-xl border border-white/10 bg-slate-900/90 text-center">
                  <div className="text-slate-400 text-xs uppercase tracking-wider mb-1">Total Cost</div>
                  <div className="text-2xl scoreboard-text text-white font-black">
                    ₹{totalCost.toFixed(1)} <span className="text-sm text-slate-400">Cr</span>
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-white/10 bg-slate-900/90 text-center">
                  <div className="text-slate-400 text-xs uppercase tracking-wider mb-1">Remaining</div>
                  <div className={`text-2xl scoreboard-text font-black ${(budget - totalCost) < 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                    ₹{(budget - totalCost).toFixed(1)} <span className="text-sm text-emerald-500/70">Cr</span>
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-white/10 bg-slate-900/90 text-center">
                  <div className="text-slate-400 text-xs uppercase tracking-wider mb-1">Total Power Index</div>
                  <div className="text-2xl scoreboard-text text-amber-400 font-black flex items-center justify-center gap-1.5">
                    <Zap className="w-5 h-5" /> {totalPower}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {['Batter', 'Wicket-Keeper', 'All-Rounder', 'Bowler'].map((role) => {
                  const rolePlayers = groupedSquad?.[role] || [];
                  if (rolePlayers.length === 0) return null;

                  return (
                    <div key={role} className="p-4 sm:p-5 rounded-2xl border border-white/10 bg-slate-900/90">
                      <h3 className="text-sm font-black uppercase tracking-wider text-slate-200 mb-3 border-b border-white/10 pb-2">
                        {role}s <span className="text-slate-400 font-normal ml-1">({rolePlayers.length})</span>
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                        {rolePlayers.map((p) => (
                          <div key={p.player_id} className="bg-slate-950/90 p-3 rounded-xl border border-white/10 flex flex-col relative">
                            {lockedPlayers.some((lp) => lp.player_id === p.player_id) && (
                              <div className="absolute top-2 right-2 text-amber-400">
                                <Lock className="w-3.5 h-3.5" />
                              </div>
                            )}
                            <div className="font-bold text-sm text-white flex items-center gap-1.5 pr-5 mb-2">
                              <span className="truncate">{p.name}</span>
                              {p.is_overseas ? (
                                <Globe size={12} className="text-sky-400 shrink-0" />
                              ) : (
                                <Home size={12} className="text-emerald-400 shrink-0" />
                              )}
                            </div>
                            <div className="flex justify-between items-center mt-auto pt-2 border-t border-white/5">
                              <span className="text-slate-300 font-mono text-xs font-bold">₹{p.base_price.toFixed(1)} Cr</span>
                              <span className="text-emerald-400 text-xs font-mono font-bold">
                                PI {Math.round(p.Power_Index)}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[280px] rounded-2xl border border-dashed border-white/15 bg-slate-900/60 flex flex-col items-center justify-center p-8 text-center text-slate-400">
              <Zap className="w-12 h-12 mb-3 text-amber-400/40" />
              <h3 className="text-xl font-display font-bold text-white mb-1">No Squad Built Yet</h3>
              <p className="max-w-md mx-auto text-xs text-gray-400">
                Adjust your budget and role rules on the left, lock any must-have stars, and tap Build Optimal Squad.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
