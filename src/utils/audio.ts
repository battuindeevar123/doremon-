/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SoundEffectType } from '../types';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    // Standard AudioContext or fallback
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  
  // Resume if suspended (common browser policy)
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  
  return audioCtx;
}

export function playSound(type: SoundEffectType) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  switch (type) {
    case 'BONK': {
      // Funny cartoon impact "bonk"
      // Primary impact (sine slide)
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(80, now + 0.15);
      
      gain.gain.setValueAtTime(0.5, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now);
      osc.stop(now + 0.15);

      // Hollow wooden resonator (triangle wave)
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(200, now);
      osc2.frequency.exponentialRampToValueAtTime(100, now + 0.2);
      
      gain2.gain.setValueAtTime(0.3, now);
      gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
      
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      
      osc2.start(now);
      osc2.stop(now + 0.2);
      break;
    }

    case 'BOING': {
      // Funny bouncy spring "boing"
      const duration = 0.4;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(120, now);
      
      // Pitch modulation for spring effect
      osc.frequency.linearRampToValueAtTime(380, now + 0.1);
      osc.frequency.linearRampToValueAtTime(180, now + 0.2);
      osc.frequency.linearRampToValueAtTime(420, now + 0.3);
      osc.frequency.linearRampToValueAtTime(240, now + 0.4);
      
      gain.gain.setValueAtTime(0.4, now);
      gain.gain.linearRampToValueAtTime(0.3, now + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.01, now + duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now);
      osc.stop(now + duration);
      break;
    }

    case 'DORAYAKI_EAT': {
      // Sound of cartoon munching (multiple chewing noises)
      const chews = 4;
      for (let i = 0; i < chews; i++) {
        const chewTime = now + i * 0.12;
        
        // Low squeak/crunch sound
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(150, chewTime);
        osc.frequency.exponentialRampToValueAtTime(60, chewTime + 0.08);
        
        gain.gain.setValueAtTime(0.2, chewTime);
        gain.gain.exponentialRampToValueAtTime(0.01, chewTime + 0.08);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(chewTime);
        osc.stop(chewTime + 0.08);
        
        // High crisp crunch (simulated with high-frequency sine)
        const oscHigh = ctx.createOscillator();
        const gainHigh = ctx.createGain();
        oscHigh.type = 'sine';
        oscHigh.frequency.setValueAtTime(1200, chewTime);
        oscHigh.frequency.exponentialRampToValueAtTime(300, chewTime + 0.05);
        
        gainHigh.gain.setValueAtTime(0.1, chewTime);
        gainHigh.gain.exponentialRampToValueAtTime(0.01, chewTime + 0.05);
        
        oscHigh.connect(gainHigh);
        gainHigh.connect(ctx.destination);
        
        oscHigh.start(chewTime);
        oscHigh.stop(chewTime + 0.05);
      }
      break;
    }

    case 'HAPPY_CHIME': {
      // Magic bell chime (pentatonic scale ascending)
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.50]; // C5, E5, G5, B5, C6
      notes.forEach((freq, index) => {
        const noteTime = now + index * 0.06;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, noteTime);
        
        gain.gain.setValueAtTime(0.2, noteTime);
        gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.3);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(noteTime);
        osc.stop(noteTime + 0.35);
      });
      break;
    }

    case 'RESTORE': {
      // Rejuvenating magic slide
      const duration = 0.5;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(261.63, now); // C4
      osc.frequency.exponentialRampToValueAtTime(880, now + duration); // A5
      
      // Add standard pitch vibrato
      const vibrato = ctx.createOscillator();
      const vibratoGain = ctx.createGain();
      vibrato.frequency.setValueAtTime(12, now);
      vibratoGain.gain.setValueAtTime(15, now);
      
      vibrato.connect(vibratoGain);
      vibratoGain.connect(osc.frequency);
      
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.linearRampToValueAtTime(0.3, now + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.01, now + duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      vibrato.start(now);
      osc.start(now);
      
      vibrato.stop(now + duration);
      osc.stop(now + duration);
      break;
    }
  }
}
