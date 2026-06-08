import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from '@react-navigation/drawer';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useDictionary } from '../context/HistoryContext';
import { useTheme } from '../context/ThemeContext';
import { getHistoryWord } from '../utils/historyHelpers';
import { APP_NAME, FONT_SIZES, SPACING } from '../utils/constants';

/**
 * Custom drawer with brand header and searchable history list.
 */
const CustomDrawerContent = (props) => {
  const { searchHistory, searchWord, loading, clearError } = useDictionary();
  const { navigation } = props;
  const { colors } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        scrollContent: {
          paddingTop: SPACING.lg,
        },
        brandHeader: {
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: SPACING.md,
          paddingBottom: SPACING.lg,
          gap: SPACING.md,
        },
        logoBox: {
          width: 44,
          height: 44,
          borderRadius: 12,
          backgroundColor: colors.primaryLight,
          alignItems: 'center',
          justifyContent: 'center',
        },
        brandTitle: {
          fontSize: FONT_SIZES.lg,
          fontWeight: '800',
          color: colors.drawerActive,
        },
        brandSubtitle: {
          fontSize: FONT_SIZES.xs,
          color: colors.drawerInactive,
          marginTop: 2,
        },
        divider: {
          height: 1,
          backgroundColor: 'rgba(255, 255, 255, 0.15)',
          marginVertical: SPACING.sm,
          marginHorizontal: SPACING.md,
        },
        historyTitle: {
          fontSize: FONT_SIZES.xs,
          fontWeight: '700',
          color: colors.drawerInactive,
          textTransform: 'uppercase',
          letterSpacing: 1,
          paddingHorizontal: SPACING.md,
          marginBottom: SPACING.xs,
        },
        historyLabel: {
          textTransform: 'capitalize',
          fontSize: FONT_SIZES.md,
        },
        emptyHistory: {
          fontSize: FONT_SIZES.sm,
          color: colors.drawerInactive,
          paddingHorizontal: SPACING.md,
          paddingBottom: SPACING.md,
          lineHeight: 20,
        },
      }),
    [colors]
  );

  const handleHistoryWordPress = async (word) => {
    clearError();
    const result = await searchWord(word);
    navigation.closeDrawer();
    if (result) {
      navigation.getParent()?.navigate('WordDetails', { word: result.word });
    }
  };

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.brandHeader}>
        <View style={styles.logoBox}>
          <MaterialCommunityIcons
            name="book-search"
            size={22}
            color={colors.surface}
          />
        </View>
        <View>
          <Text style={styles.brandTitle}>{APP_NAME}</Text>
          <Text style={styles.brandSubtitle}>LexiTech Solutions</Text>
        </View>
      </View>

      <DrawerItemList {...props} />

      <View style={styles.divider} />
      <Text style={styles.historyTitle}>Search History</Text>

      {searchHistory.length === 0 ? (
        <Text style={styles.emptyHistory}>
          No searches yet. Look up a word to build your history.
        </Text>
      ) : (
        searchHistory.map((item, index) => {
          const word = getHistoryWord(item);
          return (
            <DrawerItem
              key={`${word}-${index}`}
              label={word}
              labelStyle={styles.historyLabel}
              icon={({ color, size }) => (
                <MaterialCommunityIcons
                  name="text-search"
                  size={size}
                  color={color}
                />
              )}
              onPress={() => handleHistoryWordPress(word)}
              inactiveTintColor={colors.drawerInactive}
              activeTintColor={colors.drawerActive}
              disabled={loading}
              accessibilityLabel={`Search history item: ${word}`}
            />
          );
        })
      )}
    </DrawerContentScrollView>
  );
};

export default CustomDrawerContent;
