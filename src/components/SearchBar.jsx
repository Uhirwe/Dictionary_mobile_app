import React from 'react';
import { StyleSheet, View } from 'react-native';
import { TextInput, Button } from 'react-native-paper';
import { COLORS, SPACING, TOUCH_TARGET_MIN } from '../utils/constants';

/**
 * Reusable search bar with input field and search button.
 */
const SearchBar = ({
  value,
  onChangeText,
  onSearch,
  loading = false,
  placeholder = 'Enter a word to search...',
  autoFocus = false,
}) => {
  const handleSubmit = () => {
    if (!loading) {
      onSearch();
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        mode="outlined"
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        style={styles.input}
        outlineColor={COLORS.border}
        activeOutlineColor={COLORS.primary}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        onSubmitEditing={handleSubmit}
        editable={!loading}
        autoFocus={autoFocus}
        accessibilityLabel="Search word input"
        accessibilityHint="Enter an English word to look up its definition"
        left={<TextInput.Icon icon="magnify" />}
        right={
          value ? (
            <TextInput.Icon
              icon="close-circle"
              onPress={() => onChangeText('')}
              accessibilityLabel="Clear search input"
            />
          ) : null
        }
      />
      <Button
        mode="contained"
        onPress={handleSubmit}
        loading={loading}
        disabled={loading}
        style={styles.button}
        contentStyle={styles.buttonContent}
        buttonColor={COLORS.primary}
        icon="arrow-right"
        accessibilityLabel="Search button"
        accessibilityRole="button"
        accessibilityState={{ disabled: loading }}
      >
        Search
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: SPACING.md,
  },
  input: {
    backgroundColor: COLORS.surface,
    fontSize: 16,
  },
  button: {
    borderRadius: 8,
    minHeight: TOUCH_TARGET_MIN,
  },
  buttonContent: {
    minHeight: TOUCH_TARGET_MIN,
  },
});

export default SearchBar;
