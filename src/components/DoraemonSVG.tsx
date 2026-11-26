/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DoraemonState } from '../types';

interface DoraemonSVGProps {
  state: DoraemonState;
  onTap: (e: React.MouseEvent) => void;
  hitsCount: number;
}

export const DoraemonSVG: React.FC<DoraemonSVGProps> = ({ state, onTap, hitsCount }) => {
  // Determine eye paths/elements based on state
  const renderEyes = () => {
    switch (state) {
      case 'SHOCKED':
        return (
          <>
            {/* Left Dizzy Spiral Eye */}
            <g transform="translate(170, 100)">
              <ellipse cx="0" cy="0" rx="22" ry="32" fill="white" stroke="black" strokeWidth="4" />
              {/* Spiral path */}
              <path
                d="M -12,0 A 12,12 0 1,0 12,0 A 8,8 0 1,0 -8,0 A 4,4 0 1,0 4,0"
                fill="none"
                stroke="#1e293b"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Shock lines inside */}
              <line x1="-16" y1="-20" x2="-8" y2="-12" stroke="red" strokeWidth="2.5" />
              <line x1="16" y1="-20" x2="8" y2="-12" stroke="red" strokeWidth="2.5" />
            </g>
            {/* Right Dizzy Spiral Eye */}
            <g transform="translate(230, 100)">
              <ellipse cx="0" cy="0" rx="22" ry="32" fill="white" stroke="black" strokeWidth="4" />
              {/* Spiral path */}
              <path
                d="M -12,0 A 12,12 0 1,0 12,0 A 8,8 0 1,0 -8,0 A 4,4 0 1,0 4,0"
                fill="none"
                stroke="#1e293b"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Shock lines inside */}
              <line x1="-16" y1="-20" x2="-8" y2="-12" stroke="red" strokeWidth="2.5" />
              <line x1="16" y1="-20" x2="8" y2="-12" stroke="red" strokeWidth="2.5" />
            </g>
          </>
        );

      case 'HAPPY':
        return (
          <>
            {/* Left Smiling Eye */}
            <g transform="translate(170, 100)">
              <ellipse cx="0" cy="0" rx="22" ry="32" fill="white" stroke="black" strokeWidth="4" />
              {/* Curved smiling line */}
              <path
                d="M -16,8 Q 0,-12 16,8"
                fill="none"
                stroke="black"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </g>
            {/* Right Smiling Eye */}
            <g transform="translate(230, 100)">
              <ellipse cx="0" cy="0" rx="22" ry="32" fill="white" stroke="black" strokeWidth="4" />
              {/* Curved smiling line */}
              <path
                d="M -16,8 Q 0,-12 16,8"
                fill="none"
                stroke="black"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </g>
          </>
        );

      case 'SAD':
        return (
          <>
            {/* Left Sad Eye with Crying Tears */}
            <g transform="translate(170, 100)">
              <ellipse cx="0" cy="0" rx="22" ry="32" fill="white" stroke="black" strokeWidth="4" />
              {/* Drooping closed eye */}
              <path
                d="M -14,-4 Q 0,10 14,-4"
                fill="none"
                stroke="black"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Flowing Tear */}
              <path
                d="M -6,10 C -12,25 -2,32 -6,45 C -10,32 -14,25 -8,10"
                fill="#38bdf8"
                opacity="0.85"
              />
            </g>
            {/* Right Sad Eye with Crying Tears */}
            <g transform="translate(230, 100)">
              <ellipse cx="0" cy="0" rx="22" ry="32" fill="white" stroke="black" strokeWidth="4" />
              {/* Drooping closed eye */}
              <path
                d="M -14,-4 Q 0,10 14,-4"
                fill="none"
                stroke="black"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Flowing Tear */}
              <path
                d="M 6,10 C 12,25 2,32 6,45 C 10,32 14,25 8,10"
                fill="#38bdf8"
                opacity="0.85"
              />
            </g>
          </>
        );

      case 'EATING':
        return (
          <>
            {/* Closed content happy eyes (^^) */}
            <g transform="translate(170, 100)">
              <ellipse cx="0" cy="0" rx="22" ry="32" fill="white" stroke="black" strokeWidth="4" />
              <path
                d="M -14,4 Q 0,-10 14,4"
                fill="none"
                stroke="black"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </g>
            <g transform="translate(230, 100)">
              <ellipse cx="0" cy="0" rx="22" ry="32" fill="white" stroke="black" strokeWidth="4" />
              <path
                d="M -14,4 Q 0,-10 14,4"
                fill="none"
                stroke="black"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </g>
          </>
        );

      case 'IDLE':
      default:
        return (
          <>
            {/* Left Normal Eye */}
            <g transform="translate(170, 100)">
              <ellipse cx="0" cy="0" rx="22" ry="32" fill="white" stroke="black" strokeWidth="4" />
              {/* Pupil */}
              <motion.circle
                cx="6"
                cy="4"
                r="6"
                fill="black"
                animate={{
                  scaleY: [1, 1, 0.1, 1, 1],
                  y: [0, 0, 3, 0, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  repeatDelay: 2.5,
                }}
              />
              {/* Highlight */}
              <circle cx="4" cy="2" r="2" fill="white" />
            </g>
            {/* Right Normal Eye */}
            <g transform="translate(230, 100)">
              <ellipse cx="0" cy="0" rx="22" ry="32" fill="white" stroke="black" strokeWidth="4" />
              {/* Pupil */}
              <motion.circle
                cx="-6"
                cy="4"
                r="6"
                fill="black"
                animate={{
                  scaleY: [1, 1, 0.1, 1, 1],
                  y: [0, 0, 3, 0, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  repeatDelay: 2.5,
                }}
              />
              {/* Highlight */}
              <circle cx="-8" cy="2" r="2" fill="white" />
            </g>
          </>
        );
    }
  };

  const renderMouth = () => {
    switch (state) {
      case 'SHOCKED':
        return (
          // Huge open yelling/screaming mouth
          <g>
            <path
              d="M 155,190 Q 200,285 245,190"
              fill="#991b1b"
              stroke="black"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Screaming tongue */}
            <path
              d="M 175,225 Q 200,245 225,225 Q 200,275 175,225"
              fill="#f43f5e"
            />
            {/* Sweat drips in mouth or stress lines */}
            <path d="M 190,195 L 190,205 M 210,195 L 210,205" stroke="white" strokeWidth="2" />
          </g>
        );

      case 'HAPPY':
        return (
          // Huge cheerful laugh mouth
          <g>
            <path
              d="M 150,185 Q 200,270 250,185 Z"
              fill="#dc2626"
              stroke="black"
              strokeWidth="4"
            />
            {/* Cute big pink tongue */}
            <path
              d="M 165,220 Q 200,200 235,220 Q 200,265 165,220"
              fill="#fda4af"
            />
          </g>
        );

      case 'SAD':
        return (
          // Drooping crying squiggly mouth
          <path
            d="M 160,215 Q 180,195 200,215 Q 220,235 240,215"
            fill="none"
            stroke="black"
            strokeWidth="4"
            strokeLinecap="round"
          />
        );

      case 'EATING':
        return (
          // Chewing asymmetrical side mouth
          <g>
            <path
              d="M 165,190 Q 185,210 200,190 Q 215,200 235,190"
              fill="none"
              stroke="black"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Chewing crumbs floating around */}
            <circle cx="150" cy="210" r="2.5" fill="#ca8a04" />
            <circle cx="250" cy="205" r="2" fill="#ca8a04" />
          </g>
        );

      case 'IDLE':
      default:
        return (
          // Classic open smiling cat mouth (3-shape smile)
          <path
            d="M 150,185 Q 175,215 200,185 Q 225,215 250,185"
            fill="none"
            stroke="black"
            strokeWidth="4"
            strokeLinecap="round"
          />
        );
    }
  };

  const renderWhiskers = () => {
    const isShocked = state === 'SHOCKED';

    return (
      <g>
        {/* Left Whiskers */}
        <motion.line
          x1="145"
          y1="160"
          x2="85"
          y2="145"
          stroke="black"
          strokeWidth="3.5"
          strokeLinecap="round"
          animate={isShocked ? { y2: [145, 120, 160, 145], x2: [85, 75, 95, 85] } : {}}
          transition={{ duration: 0.2, repeat: isShocked ? 2 : 0 }}
        />
        <motion.line
          x1="145"
          y1="178"
          x2="75"
          y2="178"
          stroke="black"
          strokeWidth="3.5"
          strokeLinecap="round"
          animate={isShocked ? { y2: [178, 195, 160, 178] } : {}}
          transition={{ duration: 0.2, repeat: isShocked ? 2 : 0 }}
        />
        <motion.line
          x1="145"
          y1="196"
          x2="85"
          y2="211"
          stroke="black"
          strokeWidth="3.5"
          strokeLinecap="round"
          animate={isShocked ? { y2: [211, 235, 190, 211], x2: [85, 75, 95, 85] } : {}}
          transition={{ duration: 0.2, repeat: isShocked ? 2 : 0 }}
        />

        {/* Right Whiskers */}
        <motion.line
          x1="255"
          y1="160"
          x2="315"
          y2="145"
          stroke="black"
          strokeWidth="3.5"
          strokeLinecap="round"
          animate={isShocked ? { y2: [145, 120, 160, 145], x2: [315, 325, 305, 315] } : {}}
          transition={{ duration: 0.2, repeat: isShocked ? 2 : 0 }}
        />
        <motion.line
          x1="255"
          y1="178"
          x2="325"
          y2="178"
          stroke="black"
          strokeWidth="3.5"
          strokeLinecap="round"
          animate={isShocked ? { y2: [178, 160, 195, 178] } : {}}
          transition={{ duration: 0.2, repeat: isShocked ? 2 : 0 }}
        />
        <motion.line
          x1="255"
          y1="196"
          x2="315"
          y2="211"
          stroke="black"
          strokeWidth="3.5"
          strokeLinecap="round"
          animate={isShocked ? { y2: [211, 190, 235, 211], x2: [315, 305, 325, 315] } : {}}
          transition={{ duration: 0.2, repeat: isShocked ? 2 : 0 }}
        />
      </g>
    );
  };

  // Determine shake physics on hit
  const bodyAnimationVariants = {
    idle: {
      y: [0, -5, 0],
      transition: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' },
    },
    shocked: {
      x: [-12, 12, -10, 10, -6, 6, -3, 3, 0],
      y: [0, -4, 4, -2, 2, 0],
      scale: [1, 0.95, 1.05, 0.98, 1.02, 1],
      transition: { duration: 0.4, ease: 'easeOut' },
    },
    eating: {
      y: [0, -3, 0, -3, 0],
      x: [0, 2, -2, 2, 0],
      transition: { duration: 0.6 },
    },
    happy: {
      y: [0, -15, 0, -15, 0],
      scaleY: [1, 0.9, 1.1, 0.9, 1.1, 1],
      transition: { duration: 0.8, ease: 'easeInOut' },
    },
  };

  const getAnimState = () => {
    if (state === 'SHOCKED') return 'shocked';
    if (state === 'EATING') return 'eating';
    if (state === 'HAPPY') return 'happy';
    return 'idle';
  };

  return (
    <div className="relative cursor-pointer select-none" onClick={onTap} id="doraemon-wrapper">
      {/* Cartoon Red Swelling Lump for high hits! */}
      <AnimatePresence>
        {hitsCount > 0 && (
          <motion.div
            initial={{ scale: 0, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute top-[5%] left-[46%] z-30 flex flex-col items-center"
            id="swelling-lump"
          >
            {/* The cartoon bump */}
            <div className="relative">
              <div className="w-10 h-8 bg-red-500 border-[3px] border-black rounded-full shadow-lg flex items-center justify-center">
                {/* Highlight on bump */}
                <div className="absolute top-1 left-2 w-3 h-1.5 bg-white opacity-60 rounded-full rotate-[-15deg]"></div>
                {/* Comic steam lines or star */}
                <span className="text-white text-xs font-bold leading-none select-none">+{hitsCount}</span>
              </div>
              {/* Pulsing distress rings */}
              <div className="absolute inset-0 border-2 border-red-400 rounded-full animate-ping opacity-25"></div>
              {/* Swirling action stars */}
              <div className="absolute -top-3 -left-3 animate-spin duration-3000">
                ⭐
              </div>
              <div className="absolute -bottom-2 -right-2 animate-bounce">
                💫
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.svg
        width="100%"
        height="100%"
        viewBox="0 0 400 450"
        className="max-w-[340px] md:max-w-[380px] mx-auto drop-shadow-2xl"
        variants={bodyAnimationVariants}
        animate={getAnimState()}
        id="doraemon-svg"
      >
        {/* Shadow base on ground */}
        <ellipse cx="200" cy="425" rx="100" ry="14" fill="rgba(20, 80, 20, 0.25)" />

        {/* --- DORAEMON BODY GROUPS --- */}

        {/* Arms and Hands */}
        <g id="doraemon-arms">
          {/* Left Arm & Hand */}
          <g>
            {/* Blue Arm */}
            <motion.path
              d="M 90,310 C 60,330 50,350 40,360"
              fill="none"
              stroke="#0ea5e9"
              strokeWidth="24"
              strokeLinecap="round"
            />
            {/* White Round Hand */}
            <circle cx="35" cy="365" r="18" fill="white" stroke="black" strokeWidth="4" />
          </g>

          {/* Right Arm & Hand (Interactive based on hit state!) */}
          <g>
            {state === 'SHOCKED' ? (
              // Shielding head posture
              <g>
                <motion.path
                  d="M 310,310 C 330,270 320,220 290,190"
                  fill="none"
                  stroke="#0ea5e9"
                  strokeWidth="24"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.15 }}
                />
                <motion.circle
                  cx="285"
                  cy="185"
                  r="18"
                  fill="white"
                  stroke="black"
                  strokeWidth="4"
                  animate={{ y: [0, -5, 5, 0], x: [0, 5, -5, 0] }}
                  transition={{ duration: 0.2, repeat: 2 }}
                />
              </g>
            ) : (
              // Standard resting arm
              <g>
                <path
                  d="M 310,310 C 340,330 350,350 360,360"
                  fill="none"
                  stroke="#0ea5e9"
                  strokeWidth="24"
                  strokeLinecap="round"
                />
                <circle cx="365" cy="365" r="18" fill="white" stroke="black" strokeWidth="4" />
              </g>
            )}
          </g>
        </g>

        {/* Legs & Feet */}
        <g id="doraemon-legs">
          {/* Blue pants/base separator */}
          <path d="M 120,400 Q 200,410 280,400 L 280,380 L 120,380 Z" fill="#0ea5e9" />
          {/* White round feet */}
          <ellipse cx="155" cy="418" rx="36" ry="18" fill="white" stroke="black" strokeWidth="4" />
          <ellipse cx="245" cy="418" rx="36" ry="18" fill="white" stroke="black" strokeWidth="4" />
          {/* Middle gap */}
          <path d="M 190,410 Q 200,398 210,410" fill="none" stroke="black" strokeWidth="3" />
        </g>

        {/* Blue Torso Body */}
        <g id="doraemon-torso">
          <rect x="110" y="270" width="180" height="120" rx="30" fill="#0ea5e9" stroke="black" strokeWidth="4.5" />
          {/* White Belly */}
          <ellipse cx="200" cy="335" rx="68" ry="54" fill="white" stroke="black" strokeWidth="4" />
          {/* 4D Pocket */}
          <path d="M 152,325 A 48,48 0 0,0 248,325 Z" fill="white" stroke="black" strokeWidth="4" />
          <line x1="152" y1="325" x2="248" y2="325" stroke="black" strokeWidth="4" />
        </g>

        {/* Collar & Bell */}
        <g id="doraemon-collar">
          {/* Red Collar */}
          <rect x="115" y="260" width="170" height="15" rx="7.5" fill="#e11d48" stroke="black" strokeWidth="4" />
          {/* Yellow Magic Bell */}
          <motion.g
            animate={state === 'SHOCKED' ? { rotate: [-10, 10, -10, 10, 0] } : {}}
            transition={{ duration: 0.3 }}
            transform="translate(200, 282)"
            style={{ originX: '200px', originY: '282px' }}
          >
            <circle cx="0" cy="8" r="16" fill="#fbbf24" stroke="black" strokeWidth="4" />
            {/* Bell details */}
            <line x1="-15" y1="2" x2="15" y2="2" stroke="black" strokeWidth="3.5" />
            <line x1="-15" y1="5" x2="15" y2="5" stroke="black" strokeWidth="3.5" />
            <circle cx="0" cy="11" r="3.5" fill="#334155" />
            <line x1="0" y1="14" x2="0" y2="23" stroke="black" strokeWidth="3.5" strokeLinecap="round" />
          </motion.g>
        </g>

        {/* --- DORAEMON HEAD GROUP --- */}
        <g id="doraemon-head">
          {/* Blue head circle */}
          <circle cx="200" cy="160" r="125" fill="#0ea5e9" stroke="black" strokeWidth="5.5" />

          {/* White face mask */}
          <ellipse cx="200" cy="174" rx="104" ry="94" fill="white" stroke="black" strokeWidth="4.5" />

          {/* Whiskers */}
          {renderWhiskers()}

          {/* Eyes */}
          {renderEyes()}

          {/* Red Nose */}
          <g>
            <circle cx="200" cy="136" r="16" fill="#dc2626" stroke="black" strokeWidth="4" />
            {/* Nose highlight */}
            <circle cx="194" cy="131" r="5" fill="white" />
          </g>

          {/* Nose-Mouth connecting line */}
          <line x1="200" y1="152" x2="200" y2="185" stroke="black" strokeWidth="4" />

          {/* Mouth */}
          {renderMouth()}

          {/* Rosy Cheeks Blush */}
          {(state === 'HAPPY' || state === 'EATING') && (
            <g id="blush">
              <ellipse cx="125" cy="170" rx="14" ry="8" fill="#fda4af" opacity="0.6" />
              <ellipse cx="275" cy="170" rx="14" ry="8" fill="#fda4af" opacity="0.6" />
            </g>
          )}

          {/* Stress veins or hit details on head */}
          {state === 'SHOCKED' && (
            <g id="stress-veins" stroke="red" strokeWidth="3.5" strokeLinecap="round" fill="none">
              {/* Classic cross stress symbol on temple */}
              <path d="M 300,75 L 315,90 M 315,75 L 300,90" />
              <path d="M 307.5,70 L 307.5,95 M 295,82.5 L 320,82.5" opacity="0.7" />
              
              {/* Small sweat drops on face mask */}
              <path d="M 120,130 Q 115,140 120,150" stroke="#38bdf8" strokeWidth="3" />
              <path d="M 280,130 Q 285,140 280,150" stroke="#38bdf8" strokeWidth="3" />
            </g>
          )}
        </g>
      </motion.svg>
    </div>
  );
};
