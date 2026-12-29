import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

export type Progress = {
  learned: string[];
  days: string[];
  quizzes: { language: string; category: string; score: number; total: number }[];
};

const KEY = 'progress.v1';
const EMPTY: Progress = { learned: [], days: [], quizzes: [] };

/** Local calendar date, so the day changes at the user's midnight. */
export const dayKey = (date = new Date()) => `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;

export function streak(days: string[]): number {
  const date = new Date();
  // A streak is still alive if today's study hasn't happened yet.
  if (!days.includes(dayKey(date))) date.setDate(date.getDate() - 1);
  let count = 0;
  while (days.includes(dayKey(date))) {
    count++;
    date.setDate(date.getDate() - 1);
  }
  return count;
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(EMPTY);
  const [canSave, setCanSave] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((saved) => {
        if (saved) setProgress(JSON.parse(saved));
        setCanSave(true);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (canSave) AsyncStorage.setItem(KEY, JSON.stringify(progress)).catch(() => {});
  }, [progress, canSave]);

  const withToday = (days: string[]) => (days.includes(dayKey()) ? days : [...days, dayKey()]);

  const toggleLearned = (id: string) =>
    setProgress((p) =>
      p.learned.includes(id)
        ? { ...p, learned: p.learned.filter((x) => x !== id) }
        : { ...p, learned: [...p.learned, id], days: withToday(p.days) },
    );

  const addQuiz = (result: Progress['quizzes'][number]) =>
    setProgress((p) => ({ ...p, quizzes: [...p.quizzes, result], days: withToday(p.days) }));

  return { progress, toggleLearned, addQuiz };
}
