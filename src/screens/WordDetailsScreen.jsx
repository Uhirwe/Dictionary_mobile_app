import React, { useCallback, useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDictionary } from '../context/HistoryContext';
import { useAudioPlayer } from '../hooks/useAudioPlayer';
import AppHeader from '../components/AppHeader';
import PronunciationButton from '../components/PronunciationButton';
import DefinitionItem from '../components/DefinitionItem';
import SynonymChips from '../components/SynonymChips';
import WordHealthCard from '../components/WordHealthCard';
import AudioPlayerBar from '../components/AudioPlayerBar';
import LoadingIndicator from '../components/LoadingIndicator';
import ErrorMessage from '../components/ErrorMessage';
import { LinearGradient } from 'expo-linear-gradient';
import FadeInView from '../components/FadeInView';
import { useTheme } from '../context/ThemeContext';
import {
  AUDIO_PLAYBACK_STATE,
  ERROR_MESSAGES,
  ERROR_TYPES,
  FONT_SIZES,
  RADIUS,
  SPACING,
} from '../utils/constants';

const WordDetailsScreen = ({ route }) => {
  const navigation = useNavigation();
  const { currentWord, loading, error, errorType, lastSearchTerm, retrySearch } =
    useDictionary();
  const {
    playbackState,
    activeAudioUrl,
    activeIndex,
    audioError,
    playAudio,
    pauseAudio,
    stopAudio,
    clearAudioError,
  } = useAudioPlayer();
  const { colors, gradients, shadow } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        screen: { flex: 1, backgroundColor: colors.background },
        scroll: { flex: 1 },
        scrollContent: {
          padding: SPACING.md,
          paddingBottom: SPACING.xl,
        },
        centered: {
          flex: 1,
          justifyContent: 'center',
          padding: SPACING.lg,
          backgroundColor: colors.background,
        },
        wordCard: {
          backgroundColor: colors.surface,
          borderRadius: RADIUS.xl,
          padding: SPACING.lg,
          marginBottom: SPACING.md,
          overflow: 'hidden',
          ...shadow.card,
        },
        wordGradient: {
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 100,
        },
        wordTitle: {
          fontSize: FONT_SIZES.hero,
          fontWeight: '800',
          color: colors.primaryDark,
          textTransform: 'capitalize',
        },
        tagRow: {
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: SPACING.sm,
          marginTop: SPACING.md,
        },
        tagPrimary: {
          backgroundColor: colors.chipActive,
          paddingHorizontal: SPACING.md,
          paddingVertical: SPACING.xs,
          borderRadius: RADIUS.pill,
        },
        tagPrimaryText: {
          fontSize: FONT_SIZES.sm,
          fontWeight: '600',
          color: colors.primary,
          textTransform: 'capitalize',
        },
        tagGray: {
          backgroundColor: colors.chipBackground,
          paddingHorizontal: SPACING.md,
          paddingVertical: SPACING.xs,
          borderRadius: RADIUS.pill,
        },
        tagGrayText: {
          fontSize: FONT_SIZES.sm,
          color: colors.textSecondary,
          fontWeight: '500',
        },
        defCard: {
          backgroundColor: colors.surface,
          borderRadius: RADIUS.xl,
          padding: SPACING.lg,
          marginBottom: SPACING.md,
          ...shadow.card,
        },
        synonymCard: {
          backgroundColor: colors.surface,
          borderRadius: RADIUS.xl,
          padding: SPACING.lg,
          marginBottom: SPACING.md,
          ...shadow.card,
        },
        emptyText: {
          fontSize: FONT_SIZES.md,
          color: colors.textSecondary,
          textAlign: 'center',
        },
      }),
    [colors, shadow]
  );

  const handlePlay = useCallback(
    async (url, index) => {
      if (url) await playAudio(url, index);
    },
    [playAudio]
  );

  const handlePlayPause = useCallback(
    async (sources = []) => {
      if (playbackState === AUDIO_PLAYBACK_STATE.PLAYING) {
        await pauseAudio();
        return;
      }
      const url = activeAudioUrl || sources[0]?.audio;
      const index = activeIndex ?? 0;
      if (url) await playAudio(url, index);
    },
    [playbackState, activeAudioUrl, activeIndex, pauseAudio, playAudio]
  );

  if (loading) {
    return (
      <View style={styles.screen}>
        <AppHeader
          navigation={navigation}
          variant="details"
          title={route.params?.word || 'Loading'}
          onBack={() => navigation.goBack()}
        />
        <LoadingIndicator variant="skeleton" message="Refining results for you..." />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.screen}>
        <AppHeader
          navigation={navigation}
          variant="details"
          title={route.params?.word || 'Error'}
          onBack={() => navigation.goBack()}
        />
        <View style={styles.centered}>
          <ErrorMessage
            message={error}
            errorType={errorType}
            searchTerm={lastSearchTerm}
            onRetry={errorType !== ERROR_TYPES.VALIDATION ? retrySearch : null}
          />
        </View>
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
  const formattedPhonetic = phonetic
    ? `/${phonetic.replace(/^\/|\/$/g, '')}/`
    : '';
  const allSynonyms = meanings?.flatMap((m) => m.synonyms || []) || [];
  const totalDefinitions = meanings?.reduce(
    (sum, m) => sum + (m.definitions?.length || 0),
    0
  ) || 0;

  return (
    <View style={styles.screen}>
      <AppHeader
        navigation={navigation}
        variant="details"
        title={word}
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <FadeInView>
        <View style={styles.wordCard}>
          <LinearGradient
            colors={gradients.soft}
            style={styles.wordGradient}
          />
          <Text style={styles.wordTitle}>{word}</Text>
          <PronunciationButton
            phonetic={formattedPhonetic}
            audioSources={audioSources}
            playbackState={playbackState}
            activeAudioUrl={activeAudioUrl}
            activeIndex={activeIndex}
            onPlay={handlePlay}
            onStop={stopAudio}
            audioError={audioError}
            onClearError={clearAudioError}
          />
          <View style={styles.tagRow}>
            {meanings?.[0]?.partOfSpeech ? (
              <View style={styles.tagPrimary}>
                <Text style={styles.tagPrimaryText}>
                  {meanings[0].partOfSpeech}
                </Text>
              </View>
            ) : null}
            {meanings?.length > 1 ? (
              <View style={styles.tagGray}>
                <Text style={styles.tagGrayText}>
                  {meanings.length} Meanings
                </Text>
              </View>
            ) : null}
            {totalDefinitions > 0 ? (
              <View style={styles.tagGray}>
                <Text style={styles.tagGrayText}>
                  {totalDefinitions} Definitions
                </Text>
              </View>
            ) : null}
          </View>
        </View>
        </FadeInView>

        {meanings?.map((meaning, mi) =>
          meaning.definitions?.map((def, di) => (
            <FadeInView key={`${mi}-${di}`} delay={di * 80}>
            <View style={styles.defCard}>
              <DefinitionItem
                index={di + 1}
                definition={def.definition}
                example={def.example}
                partOfSpeech={
                  di === 0 && mi > 0 ? meaning.partOfSpeech : null
                }
              />
            </View>
            </FadeInView>
          ))
        )}

        <WordHealthCard
          meaningsCount={meanings?.length || 0}
          synonymsCount={allSynonyms.length}
        />

        {allSynonyms.length > 0 ? (
          <View style={styles.synonymCard}>
            <SynonymChips synonyms={allSynonyms} />
          </View>
        ) : null}
      </ScrollView>

      <AudioPlayerBar
        word={word}
        hasAudio={audioSources?.length > 0}
        playbackState={playbackState}
        onPlayPause={() => handlePlayPause(audioSources)}
        onStop={stopAudio}
      />
    </View>
  );
};

export default WordDetailsScreen;
