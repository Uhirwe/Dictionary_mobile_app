import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card, Chip, Divider } from 'react-native-paper';
import { useDictionary } from '../context/HistoryContext';
import PronunciationButton from '../components/PronunciationButton';
import DefinitionItem from '../components/DefinitionItem';
import LoadingIndicator from '../components/LoadingIndicator';
import ErrorMessage from '../components/ErrorMessage';
import {
  COLORS,
  ERROR_MESSAGES,
  FONT_SIZES,
  SPACING,
} from '../utils/constants';

/**
 * Displays detailed word information including meanings, definitions, and audio.
 */
const WordDetailsScreen = () => {
  const { currentWord, loading, error, retrySearch } = useDictionary();

  if (loading) {
    return (
      <View style={styles.centered}>
        <LoadingIndicator message="Loading word details..." />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <ErrorMessage message={error} onRetry={retrySearch} />
      </View>
    );
  }

  if (!currentWord) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyText}>{ERROR_MESSAGES.NO_DATA}</Text>
      </View>
    );
  }

  const { word, phonetic, audioSources, meanings } = currentWord;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <Card style={styles.wordCard} mode="elevated">
        <Card.Content>
          <Text
            style={styles.word}
            accessibilityRole="header"
            accessibilityLabel={`Word: ${word}`}
          >
            {word}
          </Text>
          <PronunciationButton
            audioSources={audioSources}
            phonetic={phonetic ? `/${phonetic.replace(/^\/|\/$/g, '')}/` : ''}
          />
        </Card.Content>
      </Card>

      {meanings?.length > 0 ? (
        meanings.map((meaning, meaningIndex) => (
          <Card
            key={`${meaning.partOfSpeech}-${meaningIndex}`}
            style={styles.meaningCard}
            mode="elevated"
          >
            <Card.Content>
              <Chip
                style={styles.partOfSpeechChip}
                textStyle={styles.partOfSpeechText}
                accessibilityLabel={`Part of speech: ${meaning.partOfSpeech}`}
              >
                {meaning.partOfSpeech}
              </Chip>

              {meaning.synonyms?.length > 0 ? (
                <View style={styles.tagSection}>
                  <Text style={styles.tagLabel}>Synonyms:</Text>
                  <Text style={styles.tagText}>
                    {meaning.synonyms.slice(0, 8).join(', ')}
                  </Text>
                </View>
              ) : null}

              <Divider style={styles.divider} />

              {meaning.definitions?.length > 0 ? (
                meaning.definitions.map((def, defIndex) => (
                  <DefinitionItem
                    key={`def-${meaningIndex}-${defIndex}`}
                    index={defIndex + 1}
                    definition={def.definition}
                    example={def.example}
                  />
                ))
              ) : (
                <Text style={styles.emptyText}>No definitions available.</Text>
              )}
            </Card.Content>
          </Card>
        ))
      ) : (
        <Card style={styles.meaningCard} mode="elevated">
          <Card.Content>
            <Text style={styles.emptyText}>{ERROR_MESSAGES.NO_DATA}</Text>
          </Card.Content>
        </Card>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
  },
  wordCard: {
    borderRadius: 16,
    marginBottom: SPACING.md,
    backgroundColor: COLORS.surface,
    elevation: 3,
  },
  word: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text,
    textTransform: 'capitalize',
    marginBottom: SPACING.xs,
  },
  meaningCard: {
    borderRadius: 12,
    marginBottom: SPACING.md,
    backgroundColor: COLORS.surface,
    elevation: 2,
  },
  partOfSpeechChip: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primary,
    marginBottom: SPACING.md,
  },
  partOfSpeechText: {
    color: COLORS.surface,
    fontWeight: '600',
    textTransform: 'capitalize',
    fontSize: FONT_SIZES.sm,
  },
  divider: {
    marginBottom: SPACING.md,
    backgroundColor: COLORS.border,
  },
  tagSection: {
    marginBottom: SPACING.sm,
  },
  tagLabel: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  tagText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.secondary,
    lineHeight: 20,
  },
  emptyText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    padding: SPACING.lg,
  },
});

export default WordDetailsScreen;
