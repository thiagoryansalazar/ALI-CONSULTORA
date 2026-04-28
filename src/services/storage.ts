import { UserProfile, ChatMessage } from '../types';

const KEYS = {
  PROFILE: 'ali_profile',
  HISTORY: 'ali_history',
  ONBOARDING: 'ali_onboarding_done',
};

export const storage = {
  saveProfile(profile: UserProfile): void {
    localStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
  },

  loadProfile(): UserProfile | null {
    try {
      const raw = localStorage.getItem(KEYS.PROFILE);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  saveHistory(history: ChatMessage[]): void {
    // Salva apenas últimas 30 mensagens para não estourar localStorage
    const recent = history.slice(-30);
    localStorage.setItem(KEYS.HISTORY, JSON.stringify(recent));
  },

  loadHistory(): ChatMessage[] {
    try {
      const raw = localStorage.getItem(KEYS.HISTORY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },

  setOnboardingDone(): void {
    localStorage.setItem(KEYS.ONBOARDING, 'true');
  },

  isOnboardingDone(): boolean {
    return localStorage.getItem(KEYS.ONBOARDING) === 'true';
  },

  clearAll(): void {
    Object.values(KEYS).forEach(k => localStorage.removeItem(k));
  }
};