/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DoraemonState, PlaygroundStats } from './types';
import { playSound } from './utils/audio';
import { DoraemonSVG } from './components/DoraemonSVG';
import { BackgroundMeadow } from './components/BackgroundMeadow';
import { SpeechBubble } from './components/SpeechBubble';
import { Heart, RefreshCw, Volume2, VolumeX, Info } from 'lucide-react';

export default function App() {
  const [mood, setMood] = useState<DoraemonState>('IDLE');
  const [bubbleMessage, setBubbleMessage] = useState<string>(
    'Hi Nobita! I am Doraemon, your robotic cat friend! Tap me to play!'
  );
  
  // Stats
  const [stats, setStats] = useState<PlaygroundStats>({
    timesTapped: 0,
    timesFed: 0,
    affectionScore: 100,
  });

  const [hitsCount, setHitsCount] = useState<number>(0);
  const [isFeeding, setIsFeeding] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [userInteracted, setUserInteracted] = useState<boolean>(false);
  
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-play introduction sound once on first interaction
  const triggerInitialInteraction = () => {
    if (!userInteracted) {
      setUserInteracted(true);
      if (soundEnabled) {
        playSound('HAPPY_CHIME');
      }
    }
  };

  // Handle tap / hitting Doraemon
  const handleTapDoraemon = (e: React.MouseEvent) => {
    triggerInitialInteraction();
    
    if (isFeeding) return; // Block tapping while eating

    // Increase taps stats, increase consecutive hits
    const nextHits = hitsCount + 1;
    const nextTaps = stats.timesTapped + 1;
    
    // Affection drops on hits
    const nextAffection = Math.max(0, stats.affectionScore - 15);

    setHitsCount(nextHits);
    setStats((prev) => ({
      ...prev,
      timesTapped: nextTaps,
      affectionScore: nextAffection,
    }));

    // Play funny impact sound effects
    if (soundEnabled) {
      // Rotate between Bonk and Boing for comedic effect
      playSound(nextHits % 2 === 0 ? 'BONK' : 'BOING');
    }

    // Determine mood and dialogue message
    if (nextAffection <= 20) {
      setMood('SAD');
      setBubbleMessage("Nobita, stop! 😭 You've hit me too much! I'm crying... 💔");
    } else {
      setMood('SHOCKED');
      
      const dialogues = [
        "Hey! Don't hit me! 💥",
        "Ouch! That hurts! 🤕",
        "Nobita! Stop hitting me! 😭",
        "Why are you tapping me so hard? 🗯️",
        "Hey, stop that! I'm a sensitive robot cat! 🤖",
        "My metal plates are vibrating! 🔔"
      ];
      // Keep the core requested message highly probable
      const chosenDialogue = Math.random() > 0.4 
        ? "hey don't hit me " 
        : dialogues[Math.floor(Math.random() * dialogues.length)];
        
      setBubbleMessage(chosenDialogue);
    }

    // Clear previous idle-return timer
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    // After 1.8 seconds, return to IDLE or remain SAD
    timeoutRef.current = setTimeout(() => {
      if (nextAffection <= 20) {
        setMood('SAD');
        setBubbleMessage("I'm still sad... I need a delicious Dorayaki to forgive you! 🥯");
      } else {
        setMood('IDLE');
        setBubbleMessage("Whew, that was close... Be gentle next time, okay? ✨");
      }
    }, 2000);
  };

  // Feed Dorayaki action
  const handleFeedDorayaki = () => {
    triggerInitialInteraction();
    if (isFeeding) return;

    setIsFeeding(true);
    setMood('EATING');
    setBubbleMessage("Oooh, is that... a delicious Dorayaki?! 😍🥯");
    
    if (soundEnabled) {
      playSound('DORAYAKI_EAT');
    }

    // After eating, become HAPPY
    setTimeout(() => {
      if (soundEnabled) {
        playSound('HAPPY_CHIME');
      }
      setMood('HAPPY');
      setHitsCount(0); // Reset consecutive bumps
      setBubbleMessage("Yummy! This is the best red bean pancake ever! Thank you, Nobita! 💖🥯");
      setStats((prev) => ({
        ...prev,
        timesFed: prev.timesFed + 1,
        affectionScore: 100, // Fully restore affection!
      }));

      // Return to IDLE after showing happiness
      setTimeout(() => {
        setMood('IDLE');
        setBubbleMessage("Ah, my tummy is full and happy! What should we do next? 🌟");
        setIsFeeding(false);
      }, 3000);
    }, 1500);
  };

  // Tickle / Pet Doraemon (Friendly cuddle interaction)
  const handleTickleDoraemon = () => {
    triggerInitialInteraction();
    if (isFeeding || mood === 'SHOCKED') return;

    setMood('HAPPY');
    setBubbleMessage("Ahaha! That tickles! 😄 Stop it, Nobita!");
    
    if (soundEnabled) {
      playSound('HAPPY_CHIME');
    }

    setStats((prev) => ({
      ...prev,
      affectionScore: Math.min(100, prev.affectionScore + 10),
    }));

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setMood(stats.affectionScore <= 20 ? 'SAD' : 'IDLE');
      setBubbleMessage("Hehe, cuddling is fun! 😸");
    }, 1800);
  };

  // Reset stats to fresh start
  const handleReset = () => {
    if (soundEnabled) {
      playSound('RESTORE');
    }
    setMood('IDLE');
    setHitsCount(0);
    setStats({
      timesTapped: 0,
      timesFed: 0,
      affectionScore: 100,
    });
    setBubbleMessage("Playground refreshed! I'm completely brand new and happy! Let's play! 🌟");
  };

  // Clean up timeouts on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <main className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#EEF9E0] font-sans text-[#2D3047] antialiased" id="playground-root">
      {/* Background Grass Meadow */}
      <BackgroundMeadow />

      {/* NAV BAR - Vibrant Palette Header Style */}
      <nav className="h-20 bg-white border-b-4 border-[#C8E4A7] flex items-center justify-between px-6 md:px-10 shrink-0 z-10 shadow-sm" id="app-nav">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-[#4CAF50] rounded-2xl flex items-center justify-center shadow-[3px_3px_0px_#2E7D32]">
            <span className="text-xl select-none">🐱</span>
          </div>
          <span className="text-2xl md:text-3xl font-black tracking-tight text-[#2E7D32]" id="nav-title">DORA-PALS</span>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          {/* Real Happiness Meter mapped to affectionScore */}
          <div className="flex flex-col items-end">
            <span className="text-xs font-bold uppercase tracking-wider text-[#88A47C]">Happiness Meter</span>
            <div className="w-36 md:w-48 h-4 bg-[#E0E0E0] rounded-full mt-1 border-2 border-[#C8E4A7] overflow-hidden">
              <motion.div 
                className="h-full bg-[#FFD700] rounded-full"
                animate={{ width: `${stats.affectionScore}%` }}
                transition={{ type: 'spring', stiffness: 80 }}
              />
            </div>
          </div>

          {/* User badge with Vibrant Palette branding */}
          <div className="w-11 h-11 md:w-13 md:h-13 bg-[#FF7043] rounded-full border-4 border-white shadow-md overflow-hidden flex items-center justify-center text-white font-black text-sm select-none">
            NOBITA
          </div>
        </div>
      </nav>

      {/* MAIN LAYOUT SPLIT - Responsive Layout */}
      <div className="flex-1 w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6 px-4 py-6 md:py-8 z-10 relative" id="playground-main">
        
        {/* LEFT / CENTER PANEL: Header info & Interactive Doraemon Stage */}
        <div className="flex-1 w-full flex flex-col items-center justify-center relative" id="stage-column">
          {/* Big Cartoon Heading from mockup */}
          <div className="text-center mb-10 select-none" id="cartoon-heading">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#2E7D32] tracking-tight leading-none mb-2">
              MEET YOUR BUDDY!
            </h1>
            <p className="text-sm md:text-lg font-bold text-[#558B2F]">
              Gently tap Doraemon to say hello (but don't be too rough!)
            </p>
          </div>

          {/* Interactive stage area */}
          <div className="w-full flex items-center justify-center relative min-h-[420px]" id="playground-stage">
            {/* Helper instruction tooltip if the user hasn't interacted yet */}
            <AnimatePresence>
              {!userInteracted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute top-2 bg-[#2D3047] border-2 border-[#C8E4A7] text-white text-xs md:text-sm px-4 py-2.5 rounded-2xl flex items-center gap-2 shadow-lg z-20 font-bold"
                  id="initial-helper"
                >
                  <span className="text-lg animate-bounce select-none">👉</span>
                  <span>Tap Doraemon to play with him! Make sure your volume is on! 🔊</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Floating Interactive Dorayaki during Feed Animation */}
            <AnimatePresence>
              {isFeeding && mood === 'EATING' && (
                <motion.div
                  initial={{ top: '5%', opacity: 0, scale: 0.5, rotate: 0 }}
                  animate={{ top: '55%', opacity: [1, 1, 0], scale: [1, 1.3, 0.8], rotate: 360 }}
                  transition={{ duration: 1.2, ease: 'easeIn' }}
                  className="absolute left-1/2 -translate-x-1/2 z-30 pointer-events-none"
                  id="dorayaki-falling"
                >
                  <svg width="60" height="40" viewBox="0 0 100 60" className="drop-shadow-lg">
                    {/* Top Pancake */}
                    <ellipse cx="50" cy="24" rx="36" ry="14" fill="#ca8a04" stroke="#451a03" strokeWidth="3" />
                    <ellipse cx="42" cy="18" rx="10" ry="4" fill="#fef08a" opacity="0.3" />
                    
                    {/* Red Bean Paste line */}
                    <rect x="22" y="25" width="56" height="8" rx="4" fill="#451a03" />
                    <ellipse cx="50" cy="29" rx="28" ry="4" fill="#742a0f" />

                    {/* Bottom Pancake */}
                    <ellipse cx="50" cy="34" rx="34" ry="14" fill="#a16207" stroke="#451a03" strokeWidth="3" />
                  </svg>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Dynamic Speech Bubble */}
            <AnimatePresence mode="wait">
              {bubbleMessage && (
                <SpeechBubble key={bubbleMessage} message={bubbleMessage} mood={mood} />
              )}
            </AnimatePresence>

            {/* Animated Doraemon character container */}
            <DoraemonSVG
              state={mood}
              onTap={handleTapDoraemon}
              hitsCount={hitsCount}
            />
          </div>
        </div>

        {/* RIGHT / DECORATIVE PANEL: Side Gadgets (matching the design theme) */}
        <div className="w-full lg:w-72 flex flex-row lg:flex-col gap-4 shrink-0" id="side-gadgets">
          {/* Gadget 1: Gadget of the Day */}
          <div className="flex-1 lg:flex-initial bg-white/90 backdrop-blur p-4 rounded-[24px] border-4 border-[#C8E4A7] shadow-[4px_4px_0px_rgba(45,48,71,0.1)] flex items-center gap-4 transition-all hover:scale-102" id="gadget-box-1">
            <div className="w-12 h-12 bg-[#FFEB3B] rounded-2xl flex items-center justify-center text-2xl select-none shadow-[2px_2px_0px_#ca8a04]">
              🔔
            </div>
            <div>
              <p className="font-black text-sm text-[#2D3047] leading-none mb-1">Gadget of the Day</p>
              <p className="text-xs font-bold text-[#558B2F]">Bamboo Copter (Hurry up!)</p>
            </div>
          </div>

          {/* Gadget 2: Treat Buddy */}
          <div 
            onClick={handleFeedDorayaki}
            className="flex-1 lg:flex-initial bg-white/90 backdrop-blur p-4 rounded-[24px] border-4 border-[#C8E4A7] shadow-[4px_4px_0px_rgba(45,48,71,0.1)] flex items-center gap-4 cursor-pointer transition-all hover:scale-102 hover:bg-amber-50" 
            id="gadget-box-2"
          >
            <div className="w-12 h-12 bg-[#03A9F4] rounded-2xl flex items-center justify-center text-2xl select-none shadow-[2px_2px_0px_#0288D1]">
              🎂
            </div>
            <div>
              <p className="font-black text-sm text-[#2D3047] leading-none mb-1">Treat Buddy</p>
              <p className="text-xs font-bold text-[#558B2F]">Give him a Dorayaki</p>
            </div>
          </div>

          {/* Mini-Stats Board */}
          <div className="hidden lg:flex flex-col bg-white/90 backdrop-blur p-4 rounded-[24px] border-4 border-[#C8E4A7] shadow-[4px_4px_0px_rgba(45,48,71,0.1)]" id="mini-stats">
            <span className="text-xs font-black uppercase tracking-wider text-[#88A47C] mb-2 block">Play Statistics</span>
            <div className="space-y-1.5 text-xs font-bold text-[#2D3047]">
              <div className="flex justify-between">
                <span>Taps count:</span>
                <span className="text-[#2E7D32]">{stats.timesTapped}</span>
              </div>
              <div className="flex justify-between">
                <span>Fed count:</span>
                <span className="text-[#2E7D32]">{stats.timesFed}</span>
              </div>
              <div className="flex justify-between">
                <span>Consecutive bumps:</span>
                <span className="text-rose-500">{hitsCount}</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* BOTTOM CONTROL DECK - Rich interaction buttons configured in Vibrant Palette buttons theme */}
      <footer className="w-full max-w-3xl mx-auto z-10 bg-white border-t-4 md:border-4 border-[#C8E4A7] rounded-t-3xl md:rounded-3xl p-5 shadow-2xl flex flex-col gap-4 mb-0 md:mb-6" id="app-footer">
        {/* Interaction buttons bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3" id="controls-bar">
          {/* FEED BUTTON */}
          <button
            onClick={handleFeedDorayaki}
            disabled={isFeeding}
            className="flex items-center justify-center gap-2 px-4 py-3.5 bg-[#FF7043] hover:bg-[#ff5722] active:translate-y-1 disabled:opacity-50 disabled:pointer-events-none text-white font-black text-sm md:text-base rounded-2xl shadow-[4px_4px_0px_#D84315] hover:shadow-[2px_2px_0px_#D84315] border-2 border-black/10 transition-all cursor-pointer"
            id="feed-btn"
          >
            <span className="text-lg">🥯</span>
            <span>FEED DORAYAKI</span>
          </button>

          {/* PET / TICKLE BUTTON */}
          <button
            onClick={handleTickleDoraemon}
            disabled={isFeeding || mood === 'SHOCKED'}
            className="flex items-center justify-center gap-2 px-4 py-3.5 bg-[#FF5252] hover:bg-[#ff1744] active:translate-y-1 disabled:opacity-50 disabled:pointer-events-none text-white font-black text-sm md:text-base rounded-2xl shadow-[4px_4px_0px_#b71c1c] hover:shadow-[2px_2px_0px_#b71c1c] border-2 border-black/10 transition-all cursor-pointer"
            id="tickle-btn"
          >
            <span className="text-lg">😸</span>
            <span>TICKLE PET</span>
          </button>

          {/* SOUND TOGGLE */}
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`flex items-center justify-center gap-2 px-4 py-3.5 font-black text-sm md:text-base rounded-2xl shadow-[4px_4px_0px_#1565c0] hover:shadow-[2px_2px_0px_#1565c0] border-2 border-black/10 transition-all cursor-pointer active:translate-y-1 ${
              soundEnabled
                ? 'bg-[#1E88E5] hover:bg-[#1565C0] text-white'
                : 'bg-neutral-200 hover:bg-neutral-300 text-neutral-700 shadow-[4px_4px_0px_#9e9e9e] hover:shadow-[2px_2px_0px_#9e9e9e]'
            }`}
            id="sound-toggle-btn"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-5 h-5 text-white" />
                <span>SOUND ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-5 h-5 text-neutral-500" />
                <span>MUTED</span>
              </>
            )}
          </button>

          {/* REFRESH PLAYGROUND */}
          <button
            onClick={handleReset}
            className="flex items-center justify-center gap-2 px-4 py-3.5 bg-[#4CAF50] hover:bg-[#43a047] active:translate-y-1 text-white font-black text-sm md:text-base rounded-2xl shadow-[4px_4px_0px_#2E7D32] hover:shadow-[2px_2px_0px_#2E7D32] border-2 border-black/10 transition-all cursor-pointer"
            id="reset-btn"
          >
            <RefreshCw className="w-4.5 h-4.5" />
            <span>RESET PLAY</span>
          </button>
        </div>

        {/* Comic/Tip Info Strip */}
        <div className="text-center text-xs text-[#558B2F] font-bold flex items-center justify-center gap-1.5 bg-white border-[3px] border-[#C8E4A7] rounded-xl py-2 shadow-sm" id="tips-strip">
          <span>💡 TIP: If your robotic friend gets dizzy or too sad, treat him to a Dorayaki to fully cheer him up!</span>
        </div>
      </footer>
    </main>
  );
}
