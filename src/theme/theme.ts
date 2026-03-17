import { Inter_400Regular, Inter_500Medium, Inter_700Bold } from '@expo-google-fonts/inter';
import { BebasNeue_400Regular } from '@expo-google-fonts/bebas-neue';
import { Manrope_400Regular, Manrope_600SemiBold, Manrope_700Bold } from '@expo-google-fonts/manrope';
import { PlusJakartaSans_400Regular, PlusJakartaSans_500Medium, PlusJakartaSans_600SemiBold } from '@expo-google-fonts/plus-jakarta-sans';
import { Barlow_400Regular, Barlow_600SemiBold, Barlow_700Bold } from '@expo-google-fonts/barlow';

export const Theme = {
  colors: {
    background: '#0d1117',
    surface: '#121921',
    surfaceLight: '#1c2431',
    primary: '#41479b',
    secondary: '#52b4f5',
    accent: '#ab72fb',
    cyan: '#00f0ff',
    text: '#f0f6fc',
    textMuted: '#8287b0',
    border: 'rgba(255, 255, 255, 0.1)',
    success: '#53b44c',
    error: '#ff4b55',
    warning: '#fab446',
    white: '#ffffff',
    black: '#000000',
  },
  fonts: {
    heading: 'Manrope_700Bold',
    subheading: 'Barlow_600SemiBold',
    body: 'PlusJakartaSans_400Regular',
    medium: 'PlusJakartaSans_500Medium',
    accent: 'BebasNeue_400Regular',
    regular: 'PlusJakartaSans_400Regular',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 40,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 16,
    xl: 24,
    full: 999,
  },
  shadows: {
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 5,
    }
  }
};

export const FontConfig = {
  Inter_400Regular,
  Inter_500Medium,
  Inter_700Bold,
  BebasNeue_400Regular,
  Manrope_400Regular,
  Manrope_600SemiBold,
  Manrope_700Bold,
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  Barlow_400Regular,
  Barlow_600SemiBold,
  Barlow_700Bold,
};
