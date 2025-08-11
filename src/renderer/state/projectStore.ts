import {create} from 'zustand'
import {ProjectSettings} from "../../types/project";

// Тип стора
export interface ProjectStore {
    currentProject: ProjectSettings | null
    setProject: (project: ProjectSettings) => void
    updateProject: (updates: Partial<ProjectSettings>) => void
}

// Zustand store
export const useProjectStore = create<ProjectStore>((set) => ({
    currentProject: null,

    // Устанавливаем новый проект целиком
    setProject: (project) => set({currentProject: project}),

    // Обновляем отдельные поля проекта
    updateProject: (updates) =>
        set((state) =>
            state.currentProject
                ? {currentProject: {...state.currentProject, ...updates}}
                : state
        ),
    clearProject: () => set({ currentProject: null }),
}))
