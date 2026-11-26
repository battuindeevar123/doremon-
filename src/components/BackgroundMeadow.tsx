/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

export const BackgroundMeadow: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden select-none -z-10" id="meadow-background">
      {/* Sky / Air with the exact mock colors */}
      <div className="absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-[#EEF9E0] to-[#D4EDC1]" id="meadow-sky">
        {/* Soft Warm Sun */}
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-8 left-16 w-24 h-24 bg-yellow-100 rounded-full blur-md opacity-80"
          id="sun-blur"
        />
        <div className="absolute top-10 left-18 w-20 h-20 bg-yellow-300 rounded-full shadow-lg shadow-yellow-200/40" id="sun-core" />

        {/* Floating Clouds */}
        <motion.div
          initial={{ x: '-10%' }}
          animate={{ x: '110%' }}
          transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
          className="absolute top-6 left-0 flex items-center space-x-1 opacity-70"
          id="cloud-1"
        >
          <div className="w-14 h-9 bg-white rounded-full"></div>
          <div className="w-18 h-12 bg-white rounded-full -ml-4 -mt-2"></div>
          <div className="w-12 h-9 bg-white rounded-full -ml-3"></div>
        </motion.div>

        {/* Distant Hills / Tree line (Greenery) */}
        <div className="absolute bottom-0 inset-x-0 h-14 flex items-end justify-between opacity-75" id="hills">
          <div className="w-[30%] h-14 bg-[#558B2F] rounded-t-[100px]"></div>
          <div className="w-[45%] h-16 bg-[#2E7D32] rounded-t-[120px] -mx-4"></div>
          <div className="w-[35%] h-12 bg-[#88A47C] rounded-t-[90px]"></div>
        </div>
      </div>

      {/* Concrete Fence (Vibrant Palette's Lime Divider Walls) */}
      <div className="absolute inset-x-0 top-[45%] -translate-y-2 h-4 bg-[#88A47C] opacity-25" id="dirt-line" />
      <div className="absolute inset-x-0 top-[45%] h-12 bg-white border-y-4 border-[#C8E4A7] flex justify-around" id="concrete-wall">
        {/* Panel separators */}
        {[...Array(12)].map((_, i) => (
          <div key={i} className="w-[3px] h-full bg-[#C8E4A7] opacity-65" />
        ))}
      </div>

      {/* Main Grassy Meadow (The prominent vibrant green grass) */}
      <div className="absolute inset-x-0 bottom-0 top-[calc(45%+44px)] bg-gradient-to-b from-[#A1DB58] to-[#2E7D32]" id="grass-field">
        {/* Detailed Lawn Texture Grid (Subtle green lines) */}
        <div className="absolute inset-0 bg-[radial-gradient(#166534_1px,transparent_1px)] [background-size:16px_16px] opacity-15"></div>

        {/* Swaying Flowers & Grass blades using CSS/motion */}
        <div className="absolute inset-0 pointer-events-none" id="meadow-vegetation">
          {/* Yellow flower 1 */}
          <motion.div
            animate={{ rotate: [-5, 5, -5] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-20 left-[15%] flex flex-col items-center origin-bottom"
          >
            <div className="w-3 h-3 bg-yellow-400 rounded-full shadow-sm" />
            <div className="w-[2px] h-8 bg-green-700" />
          </motion.div>

          {/* Yellow flower 2 */}
          <motion.div
            animate={{ rotate: [6, -6, 6] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-8 right-[20%] flex flex-col items-center origin-bottom"
          >
            <div className="w-3.5 h-3.5 bg-yellow-300 rounded-full shadow-sm" />
            <div className="w-[2px] h-10 bg-green-700" />
          </motion.div>

          {/* White Flower 3 */}
          <motion.div
            animate={{ rotate: [-4, 4, -4] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-16 left-[65%] flex flex-col items-center origin-bottom"
          >
            <div className="w-2.5 h-2.5 bg-white rounded-full shadow-sm border border-yellow-300" />
            <div className="w-[2px] h-6 bg-green-700" />
          </motion.div>

          {/* Sways of weed/tall grass */}
          <motion.div
            animate={{ rotate: [-10, 8, -10] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-12 left-[40%] origin-bottom"
          >
            <div className="w-1.5 h-8 bg-emerald-800 rounded-full" />
          </motion.div>
        </div>

        {/* Stacked Concrete Pipes (Classic Doraemon Landmark) */}
        <div className="absolute bottom-6 right-[6%] scale-80 md:scale-100 origin-bottom-right" id="concrete-pipes-group">
          {/* Shadow of pipes */}
          <ellipse cx="60" cy="52" rx="65" ry="10" fill="rgba(21, 60, 21, 0.4)" />

          {/* Bottom Pipe Left */}
          <div className="absolute bottom-0 left-0 w-24 h-12 bg-neutral-400 border-[3.5px] border-neutral-600 rounded-full flex items-center justify-start overflow-hidden">
            <div className="w-5 h-full bg-neutral-600 opacity-70 border-r border-neutral-700" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/25 pointer-events-none" />
          </div>

          {/* Bottom Pipe Right */}
          <div className="absolute bottom-0 left-16 w-24 h-12 bg-neutral-400 border-[3.5px] border-neutral-600 rounded-full flex items-center justify-start overflow-hidden">
            <div className="w-5 h-full bg-neutral-600 opacity-70 border-r border-neutral-700" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/25 pointer-events-none" />
          </div>

          {/* Top Pipe (Stacked) */}
          <div className="absolute bottom-[30px] left-8 w-24 h-12 bg-neutral-400 border-[3.5px] border-neutral-600 rounded-full flex items-center justify-start overflow-hidden shadow-md">
            <div className="w-5 h-full bg-neutral-600 opacity-70 border-r border-neutral-700" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/25 pointer-events-none" />
          </div>

          {/* Dark Circular Openings on the left of pipes (representing hollow insides) */}
          <div className="absolute bottom-[1.5px] left-[1.5px] w-[21px] h-[9px] bg-neutral-800 rounded-full" />
          <div className="absolute bottom-[1.5px] left-[65.5px] w-[21px] h-[9px] bg-neutral-800 rounded-full" />
          <div className="absolute bottom-[31.5px] left-[33.5px] w-[21px] h-[9px] bg-neutral-800 rounded-full" />
        </div>
      </div>
    </div>
  );
};
