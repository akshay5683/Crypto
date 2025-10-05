import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Theme store
export const useThemeStore = create(
  persist(
    (set) => ({
      theme: 'dark',
      toggleTheme: () => set((state) => ({ 
        theme: state.theme === 'dark' ? 'light' : 'dark' 
      })),
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'theme-storage',
    }
  )
);

// Auth store
export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      login: (userData) => set({ 
        user: userData, 
        isAuthenticated: true 
      }),
      logout: () => set({ 
        user: null, 
        isAuthenticated: false 
      }),
      updateUser: (updates) => set((state) => ({
        user: state.user ? { ...state.user, ...updates } : null
      })),
    }),
    {
      name: 'auth-storage',
    }
  )
);

// Market data store
export const useMarketStore = create((set, get) => ({
  selectedAsset: null,
  watchlist: [],
  marketData: {},
  
  setSelectedAsset: (asset) => set({ selectedAsset: asset }),
  
  addToWatchlist: (asset) => set((state) => ({
    watchlist: state.watchlist.find(item => item.symbol === asset.symbol) 
      ? state.watchlist 
      : [...state.watchlist, asset]
  })),
  
  removeFromWatchlist: (symbol) => set((state) => ({
    watchlist: state.watchlist.filter(item => item.symbol !== symbol)
  })),
  
  updateMarketData: (category, data) => set((state) => ({
    marketData: { ...state.marketData, [category]: data }
  })),
}));

// Navigation store
export const useNavigationStore = create((set) => ({
  sidebarOpen: true,
  toggleSidebar: () => set((state) => ({ 
    sidebarOpen: !state.sidebarOpen 
  })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}));

// Chart store
export const useChartStore = create((set, get) => ({
  timeframe: '1D',
  chartType: 'candlestick',
  indicators: [],
  
  setTimeframe: (timeframe) => set({ timeframe }),
  setChartType: (chartType) => set({ chartType }),
  
  addIndicator: (indicator) => set((state) => ({
    indicators: [...state.indicators, indicator]
  })),
  
  removeIndicator: (indicatorId) => set((state) => ({
    indicators: state.indicators.filter(ind => ind.id !== indicatorId)
  })),
  
  clearIndicators: () => set({ indicators: [] }),
}));