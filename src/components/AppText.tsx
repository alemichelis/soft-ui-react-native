import React from 'react';
import {StyleSheet, Text, TextProps, TextStyle} from 'react-native';

import {colors, typography, TypographyVariant} from '../theme';

interface AppTextProps extends TextProps {
  variant?: TypographyVariant;
  color?: string;
  align?: TextStyle['textAlign'];
}

const AppText = ({
  variant = 'body',
  color = colors.text,
  align,
  style,
  ...props
}: AppTextProps) => (
  <Text
    {...props}
    style={StyleSheet.flatten([
      typography[variant],
      {color},
      align && {textAlign: align},
      style,
    ])}
  />
);

export default AppText;
