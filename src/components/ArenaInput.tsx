import React from 'react';
import { View, StyleSheet, TextInput, TextInputProps } from 'react-native';
import { Theme } from '../theme/theme';
import { ArenaText } from './ArenaText';

interface ArenaInputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: any;
}

export const ArenaInput: React.FC<ArenaInputProps> = ({ label, error, containerStyle, ...props }) => {
  return (
    <View style={[styles.container, containerStyle]}>
      {label && <ArenaText variant="caption" style={styles.label}>{label}</ArenaText>}
      <View style={[styles.inputWrapper, error && styles.inputError]}>
        <TextInput 
          style={styles.input}
          placeholderTextColor="rgba(255,255,255,0.3)"
          {...props}
        />
      </View>
      {error && <ArenaText variant="caption" style={styles.errorText}>{error}</ArenaText>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    width: '100%',
  },
  label: {
    marginBottom: 8,
    color: Theme.colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  inputWrapper: {
    height: 56,
    backgroundColor: '#313552', 
    borderRadius: 24,
    paddingHorizontal: 20,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  input: {
    color: 'white', 
    fontSize: 15,
    fontFamily: Theme.fonts.body,
  },
  inputError: {
    borderColor: Theme.colors.error,
  },
  errorText: {
    color: Theme.colors.error,
    marginTop: 4,
  }
});
