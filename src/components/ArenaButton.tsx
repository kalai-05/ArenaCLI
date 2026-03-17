import React from 'react';
import { StyleSheet, Pressable, ViewStyle, TextStyle } from 'react-native';
import Animated, { 
  useAnimatedStyle, 
  useSharedValue, 
  withSpring, 
  withSequence,
  interpolate,
  Extrapolate
} from 'react-native-reanimated';
import { Theme } from '../theme/theme';
import { ArenaText } from './ArenaText';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost';

interface ArenaButtonProps {
  title: string;
  onPress: () => void;
  variant?: Variant;
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: React.ReactNode;
  disabled?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const ArenaButton: React.FC<ArenaButtonProps> = ({ 
  title, 
  onPress, 
  variant = 'primary', 
  style,
  textStyle,
  icon,
  disabled
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handlePressIn = () => {
    scale.value = withSpring(0.96);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const variantStyle = styles[variant] || styles.primary;

  return (
    <AnimatedPressable 
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={[
        styles.button,
        variantStyle as ViewStyle,
        disabled && styles.disabled,
        style,
        animatedStyle
      ]}
    >
      {icon}
      <ArenaText 
        variant="button" 
        style={[
          styles.text,
          variant === 'outline' && { color: Theme.colors.secondary },
          variant === 'ghost' && { color: Theme.colors.textMuted },
          textStyle
        ]}
      >
        {title}
      </ArenaText>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 56,
    paddingHorizontal: Theme.spacing.lg,
    borderRadius: Theme.borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    borderBottomWidth: 4,
  },
  primary: {
    backgroundColor: Theme.colors.black,
    borderBottomColor: Theme.colors.secondary,
  },
  secondary: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderBottomColor: Theme.colors.secondary,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: Theme.colors.secondary,
    borderBottomWidth: 1.5, // keep it uniform for outline
  },
  ghost: {
    backgroundColor: 'transparent',
    borderBottomWidth: 0,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    textAlign: 'center',
    fontWeight: '800', // Made slightly bolder
    color: Theme.colors.white,
    letterSpacing: 1.5, // Added some spacing for the premium look
    textTransform: 'uppercase',
  }
});
