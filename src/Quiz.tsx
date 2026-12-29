import { useState } from 'react';
import { Text, View } from 'react-native';
import { Item } from './lessons';
import { styles } from './styles';
import { Button } from './ui';

const shuffle = <T,>(list: T[]): T[] => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const makeQuestions = (items: Item[]) =>
  shuffle(items)
    .slice(0, 5)
    .map((item) => ({
      item,
      options: shuffle([item, ...shuffle(items.filter((x) => x !== item)).slice(0, 3)]).map((x) => x.meaning),
    }));

export function Quiz({ items, onFinish }: { items: Item[]; onFinish: (score: number, total: number) => void }) {
  const [questions, setQuestions] = useState(() => makeQuestions(items));
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  if (step === questions.length) {
    return (
      <View style={styles.card}>
        <Text style={styles.big}>{score} / {questions.length}</Text>
        <Text style={styles.muted}>{score === questions.length ? 'Perfect score!' : 'Keep practising.'}</Text>
        <Button label="Try again" onPress={() => { setQuestions(makeQuestions(items)); setStep(0); setScore(0); }} />
      </View>
    );
  }

  const { item, options } = questions[step];

  const choose = (option: string) => {
    setPicked(option);
    if (option === item.meaning) setScore(score + 1);
  };

  const next = () => {
    if (step === questions.length - 1) onFinish(score, questions.length);
    setStep(step + 1);
    setPicked(null);
  };

  return (
    <View style={styles.gap}>
      <Text style={styles.muted}>Question {step + 1} of {questions.length}</Text>
      <View style={styles.card}>
        <Text style={styles.muted}>What does this mean?</Text>
        <Text style={styles.big}>{item.term}</Text>
      </View>
      {options.map((option) => (
        <Button
          key={option}
          label={option}
          disabled={picked !== null}
          tone={picked === null ? undefined : option === item.meaning ? 'correct' : option === picked ? 'wrong' : undefined}
          onPress={() => choose(option)}
        />
      ))}
      {picked !== null && <Button label={step === questions.length - 1 ? 'See result' : 'Next question'} selected onPress={next} />}
    </View>
  );
}
