import React from 'react';
import { Button as PaperButton, ButtonProps as PaperButtonProps } from 'react-native-paper';
import { StyleSheet } from 'react-native';
import { colors } from '@/src/theme/colors';

interface ButtonProps extends Omit<PaperButtonProps, 'theme'> {
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ fullWidth, style, contentStyle, ...props }) => {
  return (
    <PaperButton
      style={[styles.button, fullWidth && styles.fullWidth, style]}
      contentStyle={[styles.content, contentStyle]}
      buttonColor={props.mode === 'contained' ? colors.primary : undefined}
      textColor={props.mode === 'contained' ? colors.onPrimary : colors.primary}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 8,
  },
  content: {
    paddingVertical: 6,
  },
  fullWidth: {
    width: '100%',
  },
});
