/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface SpeechBubbleProps {
  message: string;
  mood: 'SHOCKED' | 'SAD' | 'HAPPY' | 'EATING' | 'IDLE';
}

export const SpeechBubble: React.FC<SpeechBubbleProps> = ({ message, mood }) => {
  // Theme styling based on Doraemon's current state with Vibrant Palette colors
  const getBubbleStyle = () => {
    switch (mood) {
      case 'SHOCKED':
        return {
          bg: 'bg-[#FFEBEE] border-[#FF5252] text-[#D32F2F]',
          tail: 'border-t-[#FF5252]',
          accent: '💥',
        };
      case 'SAD':
        return {
          bg: 'bg-[#E1F5FE] border-[#03A9F4] text-[#0288D1]',
          tail: 'border-t-[#03A9F4]',
          accent: '😭',
        };
      case 'EATING':
        return {
          bg: 'bg-[#FFF8E1] border-[#FFB300] text-[#FF8F00]',
          tail: 'border-t-[#FFB300]',
          accent: '🥯',
        };
      case 'HAPPY':
        return {
          bg: 'bg-[#E8F5E9] border-[#4CAF50] text-[#2E7D32]',
          tail: 'border-t-[#4CAF50]',
          accent: '💖',
        };
      case 'IDLE':
      default:
        return {
          bg: 'bg-white border-[#2D3047] text-[#2D3047]',
          tail: 'border-t-[#2D3047]',
          accent: '👋',
        };
    }
  };

  const style = getBubbleStyle();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: -10 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="absolute top-[-95px] left-1/2 -translate-x-1/2 z-20 w-max max-w-[280px] md:max-w-[340px]"
      id="speech-bubble-container"
    >
      <div
        className={`relative px-6 py-4 border-4 rounded-[28px] shadow-[6px_6px_0px_rgba(45,48,71,0.15)] font-black text-base md:text-lg leading-snug flex items-center gap-2.5 ${style.bg}`}
        id="speech-bubble-box"
      >
        <span className="text-2xl shrink-0 select-none">{style.accent}</span>
        <p className="select-none tracking-tight italic">{message}</p>

        {/* Comic Tail Pointing Down */}
        <div
          className={`absolute bottom-[-13px] left-1/2 -translate-x-1/2 w-0 h-0 border-x-8 border-x-transparent border-t-[13px] ${style.tail}`}
          id="speech-bubble-tail-border"
        />
        <div
          className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 w-0 h-0 border-x-8 border-x-transparent border-t-[13px]"
          id="speech-bubble-tail-fill"
          style={{
            borderTopColor: mood === 'SHOCKED' ? '#FFEBEE' : mood === 'SAD' ? '#E1F5FE' : mood === 'EATING' ? '#FFF8E1' : mood === 'HAPPY' ? '#E8F5E9' : '#ffffff'
          }}
        />
      </div>
    </motion.div>
  );
};
