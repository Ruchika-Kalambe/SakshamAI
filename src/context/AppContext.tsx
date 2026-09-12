import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import type { UserProfile, Goal, Page, LearningProgress } from '@/types';
import { loadProfile, saveProfile, loadGoals, loadLearningProgress, saveLearningProgress } from '@/services/dbService';

const DEMO_PROFILE: UserProfile = {
  name: 'Sita',
  age: 32,
  income: 12000,
  occupation: 'Small Business',
  location: 'Rural Maharashtra',
  language: 'hindi',
  literacy_level: 'beginner',
  goal: 'Saving',
};

const DEMO_GOALS: Goal[] = [
  {
    id: 'demo-goal-1',
    goal_type: 'Emergency Fund',
    target_amount: 6000,
    current_amount: 1200,
    monthly_target: 1200,
    status: 'active',
  },
  {
    id: 'demo-goal-2',
    goal_type: 'Savings',
    target_amount: 12000,
    current_amount: 2400,
    monthly_target: 1000,
    status: 'active',
  },
  {
    id: 'demo-goal-3',
    goal_type: 'Business Investment',
    target_amount: 25000,
    current_amount: 5000,
    monthly_target: 2000,
    status: 'active',
  },
];

interface AppContextValue {
  profile: UserProfile | null;
  goals: Goal[];
  learningProgress: LearningProgress[];
  currentPage: Page;
  judgeView: boolean;
  loading: boolean;
  setCurrentPage: (page: Page) => void;
  setJudgeView: (value: boolean) => void;
  setProfile: (profile: UserProfile) => void;
  updateProfile: (partial: Partial<UserProfile>) => void;
  setGoals: (goals: Goal[]) => void;
  updateGoal: (goal: Goal) => void;
  addGoal: (goal: Goal) => void;
  removeGoal: (id: string) => void;
  markLessonComplete: (topic: string, level: string, score: number) => void;
  loadDemo: () => void;
  resetApp: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfileState] = useState<UserProfile | null>(null);
  const [goals, setGoalsState] = useState<Goal[]>([]);
  const [learningProgress, setLearningProgress] = useState<LearningProgress[]>([]);
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [judgeView, setJudgeView] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    const loadedProfile = await loadProfile();
    if (loadedProfile) {
      setProfileState(loadedProfile);
      const loadedGoals = await loadGoals(loadedProfile.id);
      setGoalsState(loadedGoals.length > 0 ? loadedGoals : DEMO_GOALS);
      const loadedProgress = await loadLearningProgress(loadedProfile.id);
      setLearningProgress(loadedProgress);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const setProfile = useCallback((p: UserProfile) => {
    setProfileState(p);
    saveProfile(p);
  }, []);

  const updateProfile = useCallback((partial: Partial<UserProfile>) => {
    setProfileState((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...partial };
      saveProfile(updated);
      return updated;
    });
  }, []);

  const setGoals = useCallback((g: Goal[]) => {
    setGoalsState(g);
  }, []);

  const updateGoal = useCallback((goal: Goal) => {
    setGoalsState((prev) => prev.map((g) => (g.id === goal.id ? goal : g)));
  }, []);

  const addGoal = useCallback((goal: Goal) => {
    setGoalsState((prev) => [...prev, goal]);
  }, []);

  const removeGoal = useCallback((id: string) => {
    setGoalsState((prev) => prev.filter((g) => g.id !== id));
  }, []);

  const markLessonComplete = useCallback((topic: string, level: string, score: number) => {
    const newProgress: LearningProgress = {
      topic,
      level,
      completed: true,
      score,
    };
    setLearningProgress((prev) => {
      const filtered = prev.filter((p) => p.topic !== topic);
      return [...filtered, newProgress];
    });
    if (profile?.id) {
      saveLearningProgress({ ...newProgress, user_id: profile.id });
    }
  }, [profile?.id]);

  const loadDemo = useCallback(() => {
    setProfileState(DEMO_PROFILE);
    setGoalsState(DEMO_GOALS);
    setCurrentPage('dashboard');
  }, []);

  const resetApp = useCallback(() => {
    setProfileState(null);
    setGoalsState([]);
    setLearningProgress([]);
    setCurrentPage('landing');
  }, []);

  return (
    <AppContext.Provider
      value={{
        profile,
        goals,
        learningProgress,
        currentPage,
        judgeView,
        loading,
        setCurrentPage,
        setJudgeView,
        setProfile,
        updateProfile,
        setGoals,
        updateGoal,
        addGoal,
        removeGoal,
        markLessonComplete,
        loadDemo,
        resetApp,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
