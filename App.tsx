import * as Speech from 'expo-speech';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { CATEGORIES, Category, Item, Language, LESSONS, SPEECH_CODE } from './src/lessons';
import { Quiz } from './src/Quiz';
import { styles } from './src/styles';
import { Button } from './src/ui';
import { streak, useProgress } from './src/useProgress';

type Tab = 'Today' | 'Lessons' | 'Quiz' | 'Progress';
const TABS: Tab[] = ['Today', 'Lessons', 'Quiz', 'Progress'];

/** Five items that change every day, cycling through the whole course. */
function todaysLesson(language: Language): Item[] {
  const all = CATEGORIES.flatMap((c) => LESSONS[language][c]);
  const now = new Date();
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000);
  return Array.from({ length: 5 }, (_, i) => all[(day * 5 + i) % all.length]);
}

export default function App() {
  const [language, setLanguage] = useState<Language>('Spanish');
  const [tab, setTab] = useState<Tab>('Today');
  const [category, setCategory] = useState<Category>('Vocabulary');
  const { progress, toggleLearned, addQuiz } = useProgress();

  const renderItem = (item: Item) => {
    const id = `${language}:${item.term}`;
    const learned = progress.learned.includes(id);
    return (
      <View key={id} style={styles.card}>
        <Text style={styles.big}>{item.term}</Text>
        <Text style={styles.text}>{item.meaning}</Text>
        <Text style={styles.muted}>Say: {item.say}</Text>
        <View style={styles.row}>
          <Button label="🔊 Listen" onPress={() => { Speech.stop(); Speech.speak(item.term, { language: SPEECH_CODE[language] }); }} />
          <Button label={learned ? '✓ Learned' : 'Mark learned'} selected={learned} onPress={() => toggleLearned(id)} />
        </View>
      </View>
    );
  };

  const quizzes = progress.quizzes.filter((q) => q.language === language);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <StatusBar style="dark" />
        <ScrollView key={tab} contentContainerStyle={styles.content}>
          <Text style={styles.title}>Language Learner</Text>
          <View style={styles.row}>
            {(Object.keys(LESSONS) as Language[]).map((l) => (
              <Button key={l} label={l} selected={l === language} onPress={() => setLanguage(l)} />
            ))}
          </View>
          <View style={styles.row}>
            {TABS.map((t) => (
              <Button key={t} label={t} selected={t === tab} onPress={() => setTab(t)} />
            ))}
          </View>

          {(tab === 'Lessons' || tab === 'Quiz') && (
            <View style={styles.row}>
              {CATEGORIES.map((c) => (
                <Button key={c} label={c} selected={c === category} onPress={() => setCategory(c)} />
              ))}
            </View>
          )}

          {tab === 'Today' && (
            <>
              <Text style={styles.section}>Today's lesson</Text>
              {todaysLesson(language).map(renderItem)}
            </>
          )}

          {tab === 'Lessons' && LESSONS[language][category].map(renderItem)}

          {tab === 'Quiz' && (
            <Quiz
              key={`${language}-${category}`}
              items={LESSONS[language][category]}
              onFinish={(score, total) => addQuiz({ language, category, score, total })}
            />
          )}

          {tab === 'Progress' && (
            <>
              <View style={styles.card}>
                <Text style={styles.big}>{streak(progress.days)}</Text>
                <Text style={styles.muted}>day streak</Text>
              </View>
              {CATEGORIES.map((c) => {
                const items = LESSONS[language][c];
                const done = items.filter((i) => progress.learned.includes(`${language}:${i.term}`)).length;
                return (
                  <View key={c} style={styles.card}>
                    <Text style={styles.text}>{c}: {done} of {items.length} learned</Text>
                    <View style={styles.track}>
                      <View style={[styles.fill, { width: `${(done / items.length) * 100}%` }]} />
                    </View>
                  </View>
                );
              })}
              <Text style={styles.section}>Recent quizzes</Text>
              {quizzes.length === 0 && <Text style={styles.muted}>No quizzes taken yet.</Text>}
              {quizzes.slice(-5).reverse().map((q, i) => (
                <View key={i} style={styles.card}>
                  <Text style={styles.text}>{q.category}: {q.score} / {q.total}</Text>
                </View>
              ))}
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
