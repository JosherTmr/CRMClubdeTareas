import { create } from 'zustand';

const useAuthStore = create((set) => ({
  user: null,
  role: null,
  isAuthenticated: false,
  login: (username, role) => set({ user: { username }, role, isAuthenticated: true }),
  logout: () => set({ user: null, role: null, isAuthenticated: false }),
}));

export default useAuthStore;