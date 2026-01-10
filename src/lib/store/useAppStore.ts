import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UserState {
    user: {
        id: string
        name: string
        email: string
        role: 'ADMIN' | 'TEACHER' | 'STUDENT' | 'PARENT' | 'super-admin'
        tenantId?: string
    } | null
    hydrated: boolean
    setUser: (user: UserState['user']) => void
    logout: () => void
}

export const useAppStore = create<UserState>()(
    persist(
        (set) => ({
            user: null,
            hydrated: false,
            setUser: (user) => set({ user }),
            logout: () => set({ user: null }),
        }),
        {
            name: 'city-school-storage',
            onRehydrateStorage: () => (state) => {
                state?.hydrated !== undefined && (state.hydrated = true)
            },
        }
    )
)
