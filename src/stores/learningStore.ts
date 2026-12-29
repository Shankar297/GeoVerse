import { create } from 'zustand';

export interface LessonModule {
  id: string;
  title: string;
  category: string;
  stepCount: number;
  completedSteps: number;
  isUnlocked: boolean;
}

interface LearningState {
  currentModuleId: string | null;
  currentStepIndex: number;
  modules: LessonModule[];
  selectModule: (moduleId: string) => void;
  setStepIndex: (step: number) => void;
  completeStep: (moduleId: string, step: number) => void;
}

export const useLearningStore = create<LearningState>((set) => ({
  currentModuleId: null,
  currentStepIndex: 0,
  modules: [
    { id: 'earth-basics', title: 'Earth & Continents Basics', category: 'world', stepCount: 5, completedSteps: 5, isUnlocked: true },
    { id: 'india-basics', title: 'Introduction to India', category: 'india', stepCount: 6, completedSteps: 2, isUnlocked: true },
    { id: 'indian-states', title: 'States & Union Territories', category: 'india', stepCount: 8, completedSteps: 0, isUnlocked: true },
    { id: 'major-rivers', title: 'Major River Basins', category: 'rivers', stepCount: 7, completedSteps: 0, isUnlocked: false },
    { id: 'himalayas', title: 'Himalayas & Terrain', category: 'mountains', stepCount: 6, completedSteps: 0, isUnlocked: false },
  ],
  selectModule: (currentModuleId) => set({ currentModuleId, currentStepIndex: 0 }),
  setStepIndex: (currentStepIndex) => set({ currentStepIndex }),
  completeStep: (moduleId, step) =>
    set((state) => ({
      modules: state.modules.map((m) =>
        m.id === moduleId
          ? { ...m, completedSteps: Math.max(m.completedSteps, step + 1) }
          : m
      ),
    })),
}));
