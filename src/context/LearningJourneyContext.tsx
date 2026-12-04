import React, { createContext, useContext, useEffect, useState } from 'react';

export interface LearningJourneyState {
  completedCourses: string[];
  favoriteCourses: string[];
  favoriteProjects: string[];
  completedStages: string[];
  completedChallenges: string[];
  weeklyGoalHours: number;
  weeklyCompletedHours: number;
  lastVisitedSlug: string | null;
}

const DEFAULT_STATE: LearningJourneyState = {
  completedCourses: [],
  favoriteCourses: [],
  favoriteProjects: [],
  completedStages: [],
  completedChallenges: [],
  weeklyGoalHours: 5,
  weeklyCompletedHours: 0,
  lastVisitedSlug: null,
};

const STORAGE_KEY = 'techpath-learning-journey-v1';

interface LearningJourneyContextValue extends LearningJourneyState {
  toggleCourseCompleted: (courseId: string) => void;
  toggleCourseFavorite: (courseId: string) => void;
  toggleProjectFavorite: (projectKey: string) => void;
  toggleStageCompleted: (stageKey: string) => void;
  toggleChallengeCompleted: (challengeId: string) => void;
  setWeeklyGoalHours: (hours: number) => void;
  setWeeklyCompletedHours: (hours: number) => void;
  setLastVisitedSlug: (slug: string) => void;
  resetProgress: () => void;
}

const LearningJourneyContext = createContext<LearningJourneyContextValue | undefined>(undefined);

function toggleItem(list: string[], item: string): string[] {
  return list.includes(item) ? list.filter((i) => i !== item) : [...list, item];
}

export const LearningJourneyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<LearningJourneyState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_STATE;
      return { ...DEFAULT_STATE, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const value: LearningJourneyContextValue = {
    ...state,
    toggleCourseCompleted: (id) =>
      setState((prev) => ({ ...prev, completedCourses: toggleItem(prev.completedCourses, id) })),
    toggleCourseFavorite: (id) =>
      setState((prev) => ({ ...prev, favoriteCourses: toggleItem(prev.favoriteCourses, id) })),
    toggleProjectFavorite: (key) =>
      setState((prev) => ({ ...prev, favoriteProjects: toggleItem(prev.favoriteProjects, key) })),
    toggleStageCompleted: (key) =>
      setState((prev) => ({ ...prev, completedStages: toggleItem(prev.completedStages, key) })),
    toggleChallengeCompleted: (id) =>
      setState((prev) => ({ ...prev, completedChallenges: toggleItem(prev.completedChallenges, id) })),
    setWeeklyGoalHours: (hours) =>
      setState((prev) => ({ ...prev, weeklyGoalHours: Math.max(1, Math.min(40, hours)) })),
    setWeeklyCompletedHours: (hours) =>
      setState((prev) => ({ ...prev, weeklyCompletedHours: Math.max(0, Math.min(40, hours)) })),
    setLastVisitedSlug: (slug) =>
      setState((prev) => (prev.lastVisitedSlug === slug ? prev : { ...prev, lastVisitedSlug: slug })),
    resetProgress: () => setState(DEFAULT_STATE),
  };

  return (
    <LearningJourneyContext.Provider value={value}>
      {children}
    </LearningJourneyContext.Provider>
  );
};

export function useLearningJourney(): LearningJourneyContextValue {
  const ctx = useContext(LearningJourneyContext);
  if (!ctx) {
    throw new Error('useLearningJourney must be used within a LearningJourneyProvider');
  }
  return ctx;
}
