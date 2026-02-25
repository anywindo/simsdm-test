import { create } from 'zustand';
import { UserRole } from '@/types/roles';
import type { User } from '@/types/auth';

interface AuthState {
    /** Current authenticated user, null if not logged in */
    user: User | null;
    /** Currently active role for multi-role users */
    activeRole: UserRole | null;
    /** Whether the auth state has been initialized from server */
    isInitialized: boolean;

    /** Set the authenticated user from Inertia shared data */
    setUser: (user: User | null) => void;
    /** Switch the active role without re-authentication */
    switchRole: (role: UserRole) => void;
    /** Check if user has a specific role */
    hasRole: (role: UserRole) => boolean;
    /** Check if user has ANY of the provided roles */
    hasAnyRole: (roles: UserRole[]) => boolean;
    /** Clear auth state (logout) */
    clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    activeRole: null,
    isInitialized: false,

    setUser: (user) => {
        if (user) {
            set((state) => ({
                user,
                activeRole: state.activeRole || user.active_role || user.roles[0] || null,
                isInitialized: true,
            }));
        } else {
            set({ user: null, activeRole: null, isInitialized: true });
        }
    },

    switchRole: (role) => {
        const { user } = get();
        if (user && user.roles.includes(role)) {
            set({ activeRole: role });
        }
    },

    hasRole: (role) => {
        const { user } = get();
        return user?.roles.includes(role) ?? false;
    },

    hasAnyRole: (roles) => {
        const { user } = get();
        if (!user) return false;
        return roles.some((role) => user.roles.includes(role));
    },

    clearAuth: () => {
        set({ user: null, activeRole: null, isInitialized: false });
    },
}));
