import { create } from 'zustand';

interface ToastConfig {
  visible: boolean;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface UiState {
  globalLoading: boolean;
  toast: ToastConfig;
  setGlobalLoading: (isLoading: boolean) => void;
  showToast: (message: string, type?: ToastConfig['type']) => void;
  hideToast: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  globalLoading: false,
  toast: { visible: false, message: '', type: 'info' },
  setGlobalLoading: (globalLoading) => set({ globalLoading }),
  showToast: (message, type = 'info') => set({ toast: { visible: true, message, type } }),
  hideToast: () => set((state) => ({ toast: { ...state.toast, visible: false } })),
}));
