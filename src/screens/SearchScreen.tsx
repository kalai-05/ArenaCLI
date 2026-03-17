import React from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { Theme } from '../theme/theme';
import { ArenaText } from '../components/ArenaText';
import { ArenaInput } from '../components/ArenaInput';

export const SearchScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack}>
            <ArenaText variant="h2">←</ArenaText>
          </TouchableOpacity>
          <ArenaText variant="h3">Search</ArenaText>
        </View>

        <View style={styles.content}>
          <ArenaText variant="caption" style={styles.label}>Search Player</ArenaText>
          <View style={styles.searchInput}>
             <ArenaText style={{ opacity: 0.5 }}>Enter Player Name</ArenaText>
             <ArenaText variant="caption">▼</ArenaText>
          </View>

          <View style={styles.resultsList}>
             <SearchResult name="Hardik Pandya" />
             <SearchResult name="Tilak Varma" />
             <SearchResult name="Marco Jansen" />
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
};

const SearchResult = ({ name }: { name: string }) => (
  <TouchableOpacity style={styles.resultItem}>
     <ArenaText variant="body">{name}</ArenaText>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  header: {
    padding: Theme.spacing.md,
  },
  content: {
    padding: Theme.spacing.md,
  },
  label: {
    marginBottom: 12,
    opacity: 0.8,
  },
  searchInput: {
    height: 52,
    backgroundColor: '#32344e',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  resultsList: {
    backgroundColor: '#32344e',
    borderRadius: 8,
    overflow: 'hidden',
  },
  resultItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  }
});
