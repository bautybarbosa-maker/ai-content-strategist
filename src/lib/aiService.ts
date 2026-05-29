import type { NicheAIResponse } from '../types';
import { mockNicheResponses } from './mockData';

function findMatchingKey(query: string): string {
  const normalized = query.toLowerCase();
  const keys = Object.keys(mockNicheResponses);
  for (const key of keys) {
    if (
      normalized.includes(key) ||
      key.includes(normalized) ||
      normalized.split(' ').some((word) => key.includes(word))
    ) {
      return key;
    }
  }
  return 'default';
}

export async function analyzeNiche(query: string): Promise<NicheAIResponse> {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const key = findMatchingKey(query);
  return mockNicheResponses[key];
}

export function reduceCredits(): Promise<number> {
  const stored = localStorage.getItem('aic_credits_used');
  const used = stored ? parseInt(stored, 10) : 0;
  const newUsed = used + 1;
  localStorage.setItem('aic_credits_used', newUsed.toString());
  return Promise.resolve(newUsed);
}

export function getCredits(): { used: number; total: number; remaining: number } {
  const tier = localStorage.getItem('aic_tier') || 'free';
  const used = parseInt(localStorage.getItem('aic_credits_used') || '0', 10);
  const total = tier === 'pro' ? 100 : 10;
  return { used, total, remaining: Math.max(0, total - used) };
}
