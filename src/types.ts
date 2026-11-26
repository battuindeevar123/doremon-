/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type DoraemonState = 'IDLE' | 'SHOCKED' | 'SAD' | 'HAPPY' | 'EATING';

export interface PlaygroundStats {
  timesTapped: number;
  timesFed: number;
  affectionScore: number; // 0 to 100
}

export type SoundEffectType = 'BONK' | 'BOING' | 'DORAYAKI_EAT' | 'HAPPY_CHIME' | 'RESTORE';
