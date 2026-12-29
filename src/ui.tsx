import { Pressable, StyleSheet, Text } from 'react-native';

type Props = { label: string; onPress: () => void; selected?: boolean; disabled?: boolean; tone?: 'correct' | 'wrong' };

export function Button({ label, onPress, selected, disabled, tone }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        selected && styles.selected,
        tone === 'correct' && styles.correct,
        tone === 'wrong' && styles.wrong,
        pressed && styles.pressed,
      ]}>
      <Text style={[styles.text, (selected || tone) && styles.textOn]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { flexGrow: 1, backgroundColor: '#e3f1ec', borderRadius: 12, paddingVertical: 12, paddingHorizontal: 12, alignItems: 'center' },
  selected: { backgroundColor: '#146c5a' },
  correct: { backgroundColor: '#1e8449' },
  wrong: { backgroundColor: '#c0392b' },
  pressed: { opacity: 0.6 },
  text: { fontSize: 15, fontWeight: '600', color: '#0f4c40' },
  textOn: { color: '#fff' },
});
