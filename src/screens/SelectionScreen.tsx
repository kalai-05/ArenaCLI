import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, ViewStyle, StatusBar, Image, Dimensions } from 'react-native';
import Animated, { FadeInRight, Layout, FadeInDown } from 'react-native-reanimated';
import { Theme } from '../theme/theme';
import { ArenaText } from '../components/ArenaText';
import { ArenaButton } from '../components/ArenaButton';

const { width } = Dimensions.get('window');

interface SelectionItem {
  id: string;
  name: string;
  subtitle?: string;
  imageUrl?: string;
  isFlag?: boolean;
}

interface SelectionScreenProps {
  title: string;
  subtitle?: string;
  items: SelectionItem[];
  onContinue: () => void;
  onBack?: () => void;
}

export const SelectionScreen: React.FC<SelectionScreenProps> = ({ title, subtitle, items, onContinue, onBack }) => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (id: string) => {
    if (selected.includes(id)) {
      setSelected(selected.filter(i => i !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  const bgText = title.includes('TEAMS') ? 'TEAM' : 'PLAYER';

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Background large text animated */}
      <View style={styles.bgTextContainer}>
        <Animated.View entering={FadeInDown.delay(300).duration(1000).springify()}>
          <ArenaText variant="accent" style={styles.bgLargeText}>{bgText}</ArenaText>
        </Animated.View>
      </View>

      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.content}>
          <TouchableOpacity style={styles.backBtn} onPress={onBack}>
            <ArenaText variant="h2" style={{ color: 'white' }}>←</ArenaText>
          </TouchableOpacity>

          <View style={styles.header}>
            <ArenaText variant="accent" style={styles.title}>{title}</ArenaText>
          </View>

          <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
            {items.map((item, index) => (
              <Animated.View 
                key={item.id} 
                entering={FadeInRight.delay(1200 + index * 50)}
                layout={Layout.springify()}
              >
                <View style={styles.itemRow}>
                  <View style={styles.itemMain}>
                    {item.imageUrl ? (
                      <Image 
                        source={{ uri: item.imageUrl }} 
                        style={[
                          styles.image, 
                          item.isFlag ? styles.flagImage : styles.avatarImage
                        ]} 
                      />
                    ) : (
                      <View style={styles.avatarPlaceholder} />
                    )}
                    <View>
                      <ArenaText variant="h3" style={styles.itemName}>{item.name}</ArenaText>
                      {item.subtitle && <ArenaText variant="caption" style={styles.itemSubtitle}>{item.subtitle}</ArenaText>}
                    </View>
                  </View>
                  
                  <TouchableOpacity 
                    onPress={() => toggle(item.id)}
                    style={[
                      styles.followBtn, 
                      selected.includes(item.id) && styles.followBtnActive
                    ]}
                  >
                    <ArenaText 
                      variant="caption" 
                      style={[styles.followText, selected.includes(item.id) && { color: 'white' }]}
                    >
                      {selected.includes(item.id) ? 'FOLLOWING' : 'FOLLOW'}
                    </ArenaText>
                  </TouchableOpacity>
                </View>
              </Animated.View>
            ))}
          </ScrollView>

          <Animated.View entering={FadeInDown.delay(1500)}>
            <ArenaButton 
              title="NEXT" 
              variant="primary" 
              onPress={onContinue} 
              style={styles.nextBtn as ViewStyle}
            />
          </Animated.View>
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
  bgTextContainer: {
    position: 'absolute',
    right: 0,
    top: 120,
    zIndex: 0,
  },
  bgLargeText: {
    fontSize: 170,
    color: Theme.colors.secondary,
    // opacity: 0.15, // Made it a subtle watermark
    letterSpacing: -10,
    lineHeight: 180,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 24,
    zIndex: 1,
  },
  backBtn: {
    marginTop: 12,
    marginBottom: 40,
    width: 40,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 42,
    fontFamily: 'BebasNeue_400Regular',
    color: 'white',
    letterSpacing: 1,
  },
  scroll: {
    flex: 1,
    marginTop: 100,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18, // Increased for breathing room
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.03)', // Subtle divider
    
  },
  itemMain: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  avatarPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: '#1c2431',
  },
  image: {
    width: 60,
    height: 60,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  flagImage: {
    width: 50,
    height: 34,
    borderRadius: 4,
    resizeMode: 'cover',
  },
  avatarImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    resizeMode: 'cover',
  },
  itemName: {
    fontSize: 20,
    color: 'white',
    fontWeight: '700',
    marginBottom: 2,
  },
  itemSubtitle: {
    opacity: 0.5,
    fontSize: 13,
    letterSpacing: 0.5,
  },
  followBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: '#000',
    borderWidth: 1.5,
    borderColor: Theme.colors.secondary,
    borderBottomWidth: 3,
    minWidth: 90,
    alignItems: 'center',
  },
  followBtnActive: {
    backgroundColor: Theme.colors.secondary,
    borderColor: Theme.colors.secondary,
  },
  followText: {
    fontWeight: '900',
    fontSize: 11,
    color: 'white',
    letterSpacing: 1.5,
  },
  nextBtn: {
    marginTop: 20,
    borderRadius: Theme.borderRadius.full,
  }
});
