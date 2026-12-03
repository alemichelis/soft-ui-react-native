import React, {useState} from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import {Ionicons} from '@expo/vector-icons';

import AppText from './AppText';
import {colors, fonts, hitSlop, inputReset, radius, spacing} from '../theme';

interface TextFieldProps extends Omit<TextInputProps, 'style'> {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  /** Shown under the field; also turns the border red. */
  error?: string;
  hint?: string;
  style?: StyleProp<ViewStyle>;
}

const TextField = ({
  label,
  icon,
  error,
  hint,
  secureTextEntry,
  style,
  onFocus,
  onBlur,
  ...props
}: TextFieldProps) => {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(Boolean(secureTextEntry));

  const borderColor = error
    ? colors.danger
    : focused
    ? colors.primary
    : colors.border;

  return (
    <View style={style}>
      <AppText variant="label" style={styles.label}>
        {label}
      </AppText>
      <View style={[styles.field, {borderColor}, focused && styles.focused]}>
        <Ionicons
          name={icon}
          size={20}
          color={focused ? colors.primary : colors.textSubtle}
        />
        <TextInput
          {...props}
          accessibilityLabel={label}
          secureTextEntry={hidden}
          placeholderTextColor={colors.textSubtle}
          style={[styles.input, inputReset]}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
        />
        {secureTextEntry && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              hidden ? 'Mostrar contraseña' : 'Ocultar contraseña'
            }
            hitSlop={hitSlop}
            onPress={() => setHidden((value) => !value)}>
            <Ionicons
              name={hidden ? 'eye-outline' : 'eye-off-outline'}
              size={20}
              color={colors.textMuted}
            />
          </Pressable>
        )}
      </View>
      {(error || hint) && (
        <AppText
          variant="caption"
          color={error ? colors.danger : colors.textMuted}
          style={styles.message}>
          {error || hint}
        </AppText>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    marginBottom: spacing.xs,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    backgroundColor: colors.surface,
  },
  focused: {
    borderWidth: 1.5,
  },
  input: {
    flex: 1,
    height: '100%',
    marginLeft: spacing.sm,
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.text,
  },
  message: {
    marginTop: 6,
  },
});

export default TextField;
