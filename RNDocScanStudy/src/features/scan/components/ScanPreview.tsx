import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

type Props = { uri: string };
export default function ScanPreview({ uri }: Props) {
  return (
    <View>
      <Image source={{ uri }} resizeMode="contain" style={styles.img} />
      <Text style={styles.caption} accessibilityRole="text">Preview</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  img: { width: '100%', height: 420, backgroundColor: '#eee', borderRadius: 8 },
  caption: { marginTop: 8, color: '#444' },
});
