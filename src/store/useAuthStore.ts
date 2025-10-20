import { persist } from 'zustand/middleware';
import { create } from 'zustand/react';
import Cookies from 'js-cookie';

type AuthStore = {
  accessToken: string;
  refreshToken: string;
  user: unknown;
  setAccessToken: (accessToken: string) => void;
  setRefreshToken: (refreshToken: string) => void;
  setUser: (user: unknown) => void;
  logOut: () => void;
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      accessToken: '',
      refreshToken: '',
      user: null,
      setAccessToken: (accessToken) => {
        if (typeof window !== 'undefined')
          localStorage.setItem('accessToken', accessToken);
        set({ accessToken: accessToken });
      },
      setRefreshToken: (refreshToken) => {
        if (typeof window !== 'undefined')
          Cookies.set('refreshToken', refreshToken, {
            expires: 30,
            secure: false,
          });
        set({ refreshToken: refreshToken });
      },
      setUser: (user) => set({ user: user }),
      logOut: () => {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('accessToken');
          Cookies.remove('refreshToken');
        }
        set({ accessToken: '', refreshToken: '', user: null });
      },
    }),
    {
      name: 'authStore',
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        user: state.user,
      }),
    },
  ),
);
