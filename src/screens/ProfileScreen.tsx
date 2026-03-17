import React from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, StatusBar } from 'react-native';
import { Theme } from '../theme/theme';
import { ArenaText } from '../components/ArenaText';

export const ProfileScreen: React.FC<{ onBack: () => void, onLogout: () => void }> = ({ onBack, onLogout }) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack}>
             <ArenaText variant="h2">←</ArenaText>
          </TouchableOpacity>
          <ArenaText variant="h3">Profile</ArenaText>
        </View>

        <View style={styles.content}>
          <View style={styles.userSection}>
             <View style={styles.avatarPlaceholder} />
             <View>
                <ArenaText variant="h2">Carlos Brathwaite</ArenaText>
                <ArenaText variant="caption" style={{ opacity: 0.6 }}>Member Since 2025</ArenaText>
             </View>
          </View>

          <View style={styles.infoGrid}>
             <View style={styles.infoBox}>
                <ArenaText variant="caption" style={styles.infoLabel}>Email</ArenaText>
                <ArenaText variant="bodyBold">carlos@arena.ai</ArenaText>
             </View>
             <View style={styles.infoBox}>
                <ArenaText variant="caption" style={styles.infoLabel}>Phone Number</ArenaText>
                <ArenaText variant="bodyBold">+44 7948986354</ArenaText>
             </View>
          </View>

          <View style={{ flex: 1 }} />

          <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
             <ArenaText variant="body" style={{ opacity: 0.6 }}>Logout</ArenaText>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  header: {
    padding: Theme.spacing.md,
  },
  content: {
    flex: 1,
    padding: Theme.spacing.md,
  },
  userSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginVertical: 32,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#32344e',
  },
  infoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 20,
  },
  infoBox: {
    flex: 1,
  },
  infoLabel: {
    opacity: 0.5,
    marginBottom: 4,
  },
  logoutButton: {
    alignSelf: 'center',
    marginBottom: 40,
    padding: 12,
  }
});
