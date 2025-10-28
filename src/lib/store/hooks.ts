import { useStore } from "@/lib/store";

export const useAuth = () => {
  return useStore((state) => ({
    isAuthenticated: state.isAuthenticated,
    isLoading: state.isLoading,
    error: state.error,
  }));
};
