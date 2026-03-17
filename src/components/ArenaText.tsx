import React from 'react';
import { StyleSheet, Text, TextProps, TextStyle } from 'react-native';
import { Theme } from '../theme/theme';

type Variant = 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'bodyBold' | 'caption' | 'accent' | 'button';

interface ArenaTextProps extends TextProps {
  variant?: Variant;
  color?: string;
  children?: React.ReactNode;
}

export const ArenaText: React.FC<ArenaTextProps> = ({ 
  children, 
  variant = 'body', 
  color = Theme.colors.text, 
  style, 
  ...props 
}) => {
  const variantStyle = styles[variant] || styles.body;

  return (
    <Text 
      style={[
        styles.base,
        variantStyle,
        { color },
        style as TextStyle
      ]} 
      {...props}
    >
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  base: {
    fontFamily: Theme.fonts.body,
  },
  h1: {
    fontFamily: Theme.fonts.heading,
    fontSize: 40,
    lineHeight: 44,
    letterSpacing: -1,
  },
  h2: {
    fontFamily: Theme.fonts.heading,
    fontSize: 28,
    lineHeight: 32,
    letterSpacing: -0.5,
  },
  h3: {
    fontFamily: Theme.fonts.subheading,
    fontSize: 20,
    lineHeight: 24,
  },
  h4: {
    fontFamily: Theme.fonts.subheading,
    fontSize: 16,
    lineHeight: 20,
  },
  body: {
    fontFamily: Theme.fonts.body,
    fontSize: 14,
    lineHeight: 20,
  },
  bodyBold: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
  },
  caption: {
    fontFamily: Theme.fonts.body,
    fontSize: 12,
    lineHeight: 16,
    color: Theme.colors.textMuted,
  },
  accent: {
    fontFamily: Theme.fonts.accent,
    fontSize: 24,
    letterSpacing: 2,
  },
  button: {
    fontFamily: Theme.fonts.medium,
    fontSize: 16,
    letterSpacing: 1,
    textTransform: 'uppercase',
  }
});
