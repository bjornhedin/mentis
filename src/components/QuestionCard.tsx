import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

interface QuestionCardProps {
  questionText: string;
  imageUrl?: string;
}

export function QuestionCard({ questionText, imageUrl }: QuestionCardProps) {
  return (
    <View style={styles.card}>
      {imageUrl && (
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          resizeMode="cover"
        />
      )}
      <Text style={[styles.text, imageUrl && styles.textWithImage]}>
        {questionText}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#383838',
    borderRadius: 16,
    overflow: 'hidden',
    marginVertical: 16,
  },
  image: {
    width: '100%',
    height: 200,
  },
  text: {
    fontSize: 20,
    fontFamily: 'Poppins_600SemiBold',
    color: '#FFFFFF',
    lineHeight: 28,
    textAlign: 'center',
    padding: 24,
  },
  textWithImage: {
    fontSize: 16,
    paddingTop: 14,
    paddingBottom: 16,
  },
});
