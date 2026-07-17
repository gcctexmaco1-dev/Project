import React from 'react';
import { Card as PaperCard, type CardProps } from 'react-native-paper';
import { StyleSheet } from 'react-native';

type InvarizCardProps = Omit<CardProps, 'elevation' | 'mode'>;

export const Card: React.FC<InvarizCardProps> = ({ style, ...props }) => {
  return <PaperCard {...props} style={[styles.card, style]} mode="elevated" elevation={1} />;
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
});
