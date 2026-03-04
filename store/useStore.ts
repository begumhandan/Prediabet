import { create } from 'zustand';

export type BkiHistoryRecord = {
    id: string;
    bmi: number;
    date: string;
};

export type StepHistoryRecord = {
    id: string;
    steps: number;
    date: string;
};

export type WaterHistoryRecord = {
    id: string;
    cups: number;
    date: string;
};

export type ReminderRecord = {
    id: string;
    category: string;
    time: string;
    description: string;
    isActive: boolean;
};

export type PostTestHistoryRecord = {
    id: string;
    score: number;
    date: string;
};

interface AppState {
    bmiHistory: BkiHistoryRecord[];
    addBmi: (bmi: number, date: string) => void;
    deleteBmi: (id: string) => void;

    stepHistory: StepHistoryRecord[];
    currentSteps: number;
    addSteps: (steps: number, date: string) => void;

    userProfile: { name: string; phone: string; email: string; };
    setUserProfile: (profile: { name: string; phone: string; email: string; }) => void;

    savedFoods: { id: string; foods: string[]; date: string }[];
    addSavedFoods: (foods: string[], date: string) => void;

    waterCups: number;
    waterHistory: WaterHistoryRecord[];
    updateWater: (cups: number) => void;
    saveWaterToHistory: (cups: number, date: string) => void;

    reminders: ReminderRecord[];
    addReminder: (reminder: Omit<ReminderRecord, 'id' | 'isActive'>) => void;
    toggleReminder: (id: string) => void;
    deleteReminder: (id: string) => void;

    postTestHistory: PostTestHistoryRecord[];
    addPostTestScore: (score: number, date: string) => void;
}

export const useStore = create<AppState>((set) => ({
    bmiHistory: [],
    addBmi: (bmi, date) => set((state) => ({
        bmiHistory: [{ id: Date.now().toString(), bmi, date }, ...state.bmiHistory]
    })),
    deleteBmi: (id) => set((state) => ({
        bmiHistory: state.bmiHistory.filter(record => record.id !== id)
    })),

    currentSteps: 70951,
    stepHistory: [
        { id: '1', steps: 5432, date: '25.02.2026' },
        { id: '2', steps: 8300, date: '24.02.2026' },
    ],
    addSteps: (steps, date) => set((state) => ({
        stepHistory: [{ id: Date.now().toString(), steps, date }, ...state.stepHistory],
        currentSteps: state.currentSteps + steps,
    })),

    userProfile: { name: '', phone: '', email: '' },
    setUserProfile: (profile) => set({ userProfile: profile }),

    savedFoods: [],
    addSavedFoods: (foods, date) => set((state) => ({
        savedFoods: [{ id: Date.now().toString(), foods, date }, ...state.savedFoods]
    })),

    waterCups: 0,
    waterHistory: [],
    updateWater: (cups) => set({ waterCups: cups }),
    saveWaterToHistory: (cups, date) => set((state) => {
        const existingIndex = state.waterHistory.findIndex(r => r.date === date);
        let newHistory = [...state.waterHistory];

        if (existingIndex >= 0) {
            newHistory[existingIndex].cups = cups;
        } else {
            newHistory = [{ id: Date.now().toString(), cups, date }, ...state.waterHistory];
        }

        return { waterHistory: newHistory };
    }),

    reminders: [
        { id: '1', category: 'İlaç Saati', time: '08:00', description: 'Sabah ilacı (Metformin)', isActive: true },
        { id: '2', category: 'Kan Şekeri Ölçümü', time: '12:30', description: 'Öğle yemeği sonrası', isActive: true },
    ],
    addReminder: (reminder) => set((state) => ({
        reminders: [...state.reminders, { ...reminder, id: Date.now().toString(), isActive: true }]
    })),
    toggleReminder: (id) => set((state) => ({
        reminders: state.reminders.map(r => r.id === id ? { ...r, isActive: !r.isActive } : r)
    })),
    deleteReminder: (id) => set((state) => ({
        reminders: state.reminders.filter(r => r.id !== id)
    })),

    postTestHistory: [],
    addPostTestScore: (score, date) => set((state) => ({
        postTestHistory: [{ id: Date.now().toString(), score, date }, ...state.postTestHistory]
    })),
}));
