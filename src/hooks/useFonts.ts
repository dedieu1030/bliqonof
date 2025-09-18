import { useEffect, useState } from 'react';
import * as Font from 'expo-font';
import { 
  Sora_400Regular,
  Sora_500Medium,
  Sora_600SemiBold,
  Sora_700Bold,
} from '@expo-google-fonts/sora';
import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from '@expo-google-fonts/poppins';
import {
  DM_Sans_400Regular,
  DM_Sans_500Medium,
  DM_Sans_600SemiBold,
  DM_Sans_700Bold,
} from '@expo-google-fonts/dm-sans';
import { FontFamily } from '@/store/brandStore';

// Configuration des polices à charger
const fontConfig = {
  Sora: {
    'Sora-Regular': Sora_400Regular,
    'Sora-Medium': Sora_500Medium,
    'Sora-SemiBold': Sora_600SemiBold,
    'Sora-Bold': Sora_700Bold,
  },
  Poppins: {
    'Poppins-Regular': Poppins_400Regular,
    'Poppins-Medium': Poppins_500Medium,
    'Poppins-SemiBold': Poppins_600SemiBold,
    'Poppins-Bold': Poppins_700Bold,
  },
  'DM Sans': {
    'DM Sans-Regular': DM_Sans_400Regular,
    'DM Sans-Medium': DM_Sans_500Medium,
    'DM Sans-SemiBold': DM_Sans_600SemiBold,
    'DM Sans-Bold': DM_Sans_700Bold,
  },
};

// Hook pour charger les polices
export const useFonts = () => {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [fontError, setFontError] = useState<string | null>(null);

  useEffect(() => {
    loadFonts();
  }, []);

  const loadFonts = async () => {
    try {
      // Charger seulement les polices qui fonctionnent
      await Font.loadAsync({
        'Sora-Regular': Sora_400Regular,
        'Sora-Medium': Sora_500Medium,
        'Sora-SemiBold': Sora_600SemiBold,
        'Sora-Bold': Sora_700Bold,
        'Poppins-Regular': Poppins_400Regular,
        'Poppins-Medium': Poppins_500Medium,
        'Poppins-SemiBold': Poppins_600SemiBold,
        'Poppins-Bold': Poppins_700Bold,
      });
      
      setFontsLoaded(true);
    } catch (error) {
      console.error('Erreur lors du chargement des polices:', error);
      setFontError(error instanceof Error ? error.message : 'Erreur inconnue');
      setFontsLoaded(true); // Continuer même en cas d'erreur
    }
  };

  return { fontsLoaded, fontError };
};

// Fonction utilitaire pour obtenir le nom de la police selon le poids
export const getFontName = (fontFamily: FontFamily, weight: 'regular' | 'medium' | 'semiBold' | 'bold' = 'regular'): string => {
  const weightMap = {
    regular: 'Regular',
    medium: 'Medium',
    semiBold: 'SemiBold',
    bold: 'Bold',
  };

  const weightSuffix = weightMap[weight];

  switch (fontFamily) {
    case 'Garet':
      // Garet est la police par défaut du système
      return 'System';
    case 'Sora':
      return `Sora-${weightSuffix}`;
    case 'Poppins':
      return `Poppins-${weightSuffix}`;
    case 'DM Sans':
      // DM Sans n'est pas chargé, fallback vers System
      return 'System';
    case 'Codec Pro':
      // Codec Pro n'est pas disponible via Google Fonts, fallback vers Garet
      return 'System';
    default:
      return 'System';
  }
};

// Fonction utilitaire pour obtenir la configuration de police complète
export const getFontConfig = (fontFamily: FontFamily, weight: 'regular' | 'medium' | 'semiBold' | 'bold' = 'regular') => {
  return {
    fontFamily: getFontName(fontFamily, weight),
    fontWeight: weight === 'regular' ? '400' : 
                weight === 'medium' ? '500' :
                weight === 'semiBold' ? '600' : '700',
  };
};