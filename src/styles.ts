import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f6f8f7' },
  content: { padding: 20, gap: 14, width: '100%', maxWidth: 520, alignSelf: 'center' },
  title: { fontSize: 28, fontWeight: '700', color: '#12352d' },
  row: { flexDirection: 'row', gap: 8 },
  gap: { gap: 10 },
  card: { backgroundColor: '#fff', borderRadius: 16, borderWidth: 1, borderColor: '#dfe8e5', padding: 18, gap: 8, alignItems: 'center' },
  big: { fontSize: 28, fontWeight: '700', color: '#12352d', textAlign: 'center' },
  text: { fontSize: 18, color: '#12352d', textAlign: 'center' },
  muted: { fontSize: 14, color: '#64766f', textAlign: 'center' },
  section: { fontSize: 18, fontWeight: '700', color: '#12352d', marginTop: 8 },
  track: { height: 10, borderRadius: 5, backgroundColor: '#e3ebe8', alignSelf: 'stretch', overflow: 'hidden' },
  fill: { height: 10, backgroundColor: '#146c5a' },
});
