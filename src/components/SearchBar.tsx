import React, {useState} from 'react';
import {Pressable, StyleSheet, TextInput, View} from 'react-native';
import {Ionicons} from '@expo/vector-icons';

import {
  colors,
  fonts,
  hitSlop,
  inputReset,
  radius,
  shadows,
  spacing,
} from '../theme';

interface SearchBarProps {
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
}

const SearchBar = ({value, onChangeText, placeholder}: SearchBarProps) => {
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.container, focused && styles.focused]}>
      <Ionicons
        name="search"
        size={20}
        color={focused ? colors.primary : colors.textMuted}
      />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textSubtle}
        returnKeyType="search"
        autoCorrect={false}
        accessibilityLabel={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[styles.input, inputReset]}
      />
      {value.length > 0 && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Borrar búsqueda"
          hitSlop={hitSlop}
          onPress={() => onChangeText('')}>
          <Ionicons name="close-circle" size={20} color={colors.textSubtle} />
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
  },
  focused: {
    borderColor: colors.primary,
  },
  input: {
    flex: 1,
    height: '100%',
    marginHorizontal: spacing.sm,
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.text,
  },
});

export default SearchBar;
