'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gameAudio, triggerGameHaptic } from '../lib/gameAudioAndHaptics';

export interface SwipeTabController<T extends string | number> {
  dragOffset: number;
  direction: 'next' | 'prev';
  touchHandlers: {
    onTouchStart: (e: React.TouchEvent<HTMLElement>) => void;
    onTouchMove: (e: React.TouchEvent<HTMLElement>) => void;
    onTouchEnd: () => void;
    onTouchCancel: () => void;
  };
  currentIndex: number;
}

/**
 * Reusable directional horizontal swipe hook for any multi-tab view.
 * Automatically ignores vertical scrolling and swipes inside horizontally-scrollable strips.
 */
export function useSwipeTabs<T extends string | number>(
  tabs: readonly T[],
  activeTab: T,
  onChange: (next: T) => void,
  disabled: boolean = false
): SwipeTabController<T> {
  const currentIndex = Math.max(0, tabs.indexOf(activeTab));
  const prevIndexRef = useRef<number>(currentIndex);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [dragOffset, setDragOffset] = useState<number>(0);

  const startRef = useRef<{ x: number; y: number; locked: 'none' | 'horizontal' | 'vertical' | 'ignore' }>({
    x: 0,
    y: 0,
    locked: 'none',
  });

  useEffect(() => {
    if (currentIndex !== prevIndexRef.current) {
      setDirection(currentIndex > prevIndexRef.current ? 'next' : 'prev');
      prevIndexRef.current = currentIndex;
    }
  }, [currentIndex]);

  const onTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    if (disabled || e.touches.length !== 1) return;
    const target = e.target as HTMLElement | null;
    // Skip horizontal tab swipe when gesturing inside horizontally scrollable tables or sliders
    const scrollAncestor = target?.closest('.overflow-x-auto, .overflow-x-scroll, [data-no-tab-swipe="true"]');
    if (scrollAncestor && scrollAncestor.scrollWidth > scrollAncestor.clientWidth + 4) {
      startRef.current = { x: 0, y: 0, locked: 'ignore' };
      return;
    }
    startRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      locked: 'none',
    };
    setDragOffset(0);
  };

  const onTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    if (disabled || startRef.current.locked === 'ignore' || startRef.current.locked === 'vertical' || e.touches.length !== 1) {
      return;
    }
    const dx = e.touches[0].clientX - startRef.current.x;
    const dy = e.touches[0].clientY - startRef.current.y;

    if (startRef.current.locked === 'none') {
      if (Math.abs(dy) > 12 && Math.abs(dy) >= Math.abs(dx) * 0.9) {
        startRef.current.locked = 'vertical';
        setDragOffset(0);
        return;
      }
      if (Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.35) {
        startRef.current.locked = 'horizontal';
      }
    }

    if (startRef.current.locked === 'horizontal') {
      // Resistance edge damping when already at first or last tab
      const atEdge = (dx > 0 && currentIndex === 0) || (dx < 0 && currentIndex === tabs.length - 1);
      const damped = atEdge ? dx * 0.22 : dx * 0.45;
      setDragOffset(Math.max(-52, Math.min(52, damped)));
    }
  };

  const finishSwipe = () => {
    if (startRef.current.locked === 'horizontal') {
      if (dragOffset < -20 && currentIndex < tabs.length - 1) {
        setDirection('next');
        gameAudio.playTabSwitch();
        triggerGameHaptic('light');
        onChange(tabs[currentIndex + 1]);
      } else if (dragOffset > 20 && currentIndex > 0) {
        setDirection('prev');
        gameAudio.playTabSwitch();
        triggerGameHaptic('light');
        onChange(tabs[currentIndex - 1]);
      }
    }
    startRef.current.locked = 'none';
    setDragOffset(0);
  };

  return {
    dragOffset,
    direction,
    currentIndex,
    touchHandlers: {
      onTouchStart,
      onTouchMove,
      onTouchEnd: finishSwipe,
      onTouchCancel: finishSwipe,
    },
  };
}

interface SwipeableTabPanelProps {
  tabKey: string | number;
  controller: SwipeTabController<any>;
  className?: string;
  children: React.ReactNode;
}

/**
 * Flowing directional wrapper for multi-tab screens.
 * Responds both to finger swipe gestures and tab-button taps with smooth slide-and-fade flow.
 */
export function SwipeableTabPanel({ tabKey, controller, className = '', children }: SwipeableTabPanelProps) {
  const flowAnimClass = controller.direction === 'next' ? 'animate-tab-next' : 'animate-tab-prev';

  return (
    <div
      {...controller.touchHandlers}
      className={`touch-pan-y overflow-x-hidden ${className}`}
    >
      <div
        key={String(tabKey)}
        style={{
          transform: controller.dragOffset !== 0 ? `translate3d(${controller.dragOffset}px, 0, 0)` : undefined,
          transition: controller.dragOffset === 0 ? 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
        }}
        className={controller.dragOffset === 0 ? flowAnimClass : undefined}
      >
        {children}
      </div>
    </div>
  );
}
