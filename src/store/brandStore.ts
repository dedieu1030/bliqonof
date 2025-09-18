import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Types pour les polices disponibles
export type FontFamily = 'Garet' | 'Sora' | 'Poppins' | 'Codec Pro' | 'DM Sans';

// Types pour les thèmes
export type Theme = 'light' | 'dark' | 'auto';

// Interface pour la configuration de branding
export interface BrandConfig {
  // Polices
  fontFamily: FontFamily;
  
  // Couleurs
  primaryColor: string;
  secondaryColor: string;
  
  // Thème
  theme: Theme;
}

// Interface pour le store de branding
interface BrandStore {
  // Configuration actuelle
  config: BrandConfig;
  
  // Actions
  setFontFamily: (fontFamily: FontFamily) => void;
  setPrimaryColor: (color: string) => void;
  setSecondaryColor: (color: string) => void;
  setTheme: (theme: Theme) => void;
  resetBranding: () => void;
  
  // Getters
  getCurrentFontFamily: () => string;
  getCurrentTheme: () => Theme;
}

// Configuration par défaut
const defaultConfig: BrandConfig = {
  fontFamily: 'Garet',
  primaryColor: '#3B82F6', // Bleu par défaut
  secondaryColor: '#8B5CF6', // Violet par défaut
  theme: 'auto',
};

// Store de branding avec persistance
export const useBrandStore = create<BrandStore>()(
  persist(
    (set, get) => ({
      // Configuration actuelle
      config: defaultConfig,
      
      // Actions
      setFontFamily: (fontFamily: FontFamily) => {
        set((state) => ({
          config: { ...state.config, fontFamily },
        }));
      },
      
      setPrimaryColor: (primaryColor: string) => {
        set((state) => ({
          config: { ...state.config, primaryColor },
        }));
      },
      
      setSecondaryColor: (secondaryColor: string) => {
        set((state) => ({
          config: { ...state.config, secondaryColor },
        }));
      },
      
      setTheme: (theme: Theme) => {
        set((state) => ({
          config: { ...state.config, theme },
        }));
      },
      
      resetBranding: () => {
        set({ config: defaultConfig });
      },
      
      // Getters
      getCurrentFontFamily: () => {
        return get().config.fontFamily;
      },
      
      getCurrentTheme: () => {
        return get().config.theme;
      },
    }),
    {
      name: 'brand-storage', // nom de la clé dans le storage
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

// Fonction utilitaire pour obtenir la police actuelle
export const getCurrentFontFamily = (): string => {
  return useBrandStore.getState().getCurrentFontFamily();
};

// Fonction utilitaire pour obtenir le thème actuel
export const getCurrentTheme = (): Theme => {
  return useBrandStore.getState().getCurrentTheme();
};
