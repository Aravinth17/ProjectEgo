import type { AaeProfile } from "./profile";

const SESSION_KEY = "ego_session_id";
const PROFILE_KEY = "ego_aae_profile";

export const getStoredSessionId = () => {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(SESSION_KEY);
};

export const getOrCreateSessionId = () => {
  if (typeof window === "undefined") return null;
  const existing = window.localStorage.getItem(SESSION_KEY);
  if (existing) return existing;
  const sessionId = window.crypto?.randomUUID?.() ?? `${Date.now()}`;
  window.localStorage.setItem(SESSION_KEY, sessionId);
  return sessionId;
};

export const saveLocalProfile = (profile: AaeProfile) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
};

export const loadLocalProfile = (): AaeProfile | null => {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(PROFILE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AaeProfile;
  } catch {
    return null;
  }
};
