"use client";

import { defaultAppState, type AppState } from "@/lib/community";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

const storageKey = "connectapp-state";

type AppStore = {
  state: AppState;
  hydrated: boolean;
  updateProfile: (patch: Partial<AppState["profile"]>) => void;
  toggleSavedPost: (postId: string) => void;
  toggleEventJoin: (eventId: string) => void;
  completeOnboarding: () => void;
  resetDemo: () => void;
};

const AppContext = createContext<AppStore | null>(null);

function readStoredState() {
  if (typeof window === "undefined") {
    return defaultAppState;
  }

  try {
    const stored = window.localStorage.getItem(storageKey);
    if (!stored) {
      return defaultAppState;
    }

    return JSON.parse(stored) as AppState;
  } catch {
    return defaultAppState;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(defaultAppState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readStoredState());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    window.localStorage.setItem(storageKey, JSON.stringify(state));
  }, [state, hydrated]);

  const value = useMemo<AppStore>(
    () => ({
      state,
      hydrated,
      updateProfile: (patch) =>
        setState((current) => ({
          ...current,
          onboardingComplete: true,
          profile: { ...current.profile, ...patch },
        })),
      toggleSavedPost: (postId) =>
        setState((current) => ({
          ...current,
          feed: current.feed.map((post) =>
            post.id === postId
              ? { ...post, savedByYou: !post.savedByYou, saves: post.savedByYou ? post.saves - 1 : post.saves + 1 }
              : post,
          ),
        })),
      toggleEventJoin: (eventId) =>
        setState((current) => ({
          ...current,
          events: current.events.map((event) =>
            event.id === eventId
              ? { ...event, joinedByYou: !event.joinedByYou, attendees: event.joinedByYou ? event.attendees - 1 : event.attendees + 1 }
              : event,
          ),
        })),
      completeOnboarding: () =>
        setState((current) => ({
          ...current,
          onboardingComplete: true,
        })),
      resetDemo: () => setState(defaultAppState),
    }),
    [hydrated, state],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppStore() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppStore must be used within AppProvider");
  }

  return context;
}