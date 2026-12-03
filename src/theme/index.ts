import {Platform, TextStyle, ViewStyle} from 'react-native';

/**
 * Design tokens for the whole app. Screens and components read every color,
 * size and text style from here, never from literals.
 */

export const colors = {
  // brand
  primary: '#0E6E6E',
  primaryPressed: '#0A5656',
  primarySoft: '#E3F1F0',
  accent: '#F0604D',

  // text
  text: '#111827',
  textMuted: '#5B6472',
  textSubtle: '#8A93A1',
  textOnDark: '#FFFFFF',
  textOnDarkMuted: 'rgba(255,255,255,0.82)',

  // surfaces
  background: '#F6F7F9',
  surface: '#FFFFFF',
  surfaceMuted: '#EEF0F3',
  border: '#E3E6EB',
  borderStrong: '#CDD2DA',

  // feedback
  star: '#F4A62A',
  success: '#1F9D6B',
  danger: '#D93F3F',

  // overlays
  scrim: 'rgba(17,24,39,0.78)',
  glass: 'rgba(255,255,255,0.92)',
} as const;

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
} as const;

/** Horizontal padding of every screen. */
export const screenPadding = spacing.lg;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
} as const;

export const fonts = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semibold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
  extrabold: 'PlusJakartaSans_800ExtraBold',
} as const;

export const typography = {
  display: {
    fontFamily: fonts.extrabold,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.6,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: -0.4,
  },
  heading: {
    fontFamily: fonts.bold,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: -0.2,
  },
  subheading: {fontFamily: fonts.semibold, fontSize: 16, lineHeight: 22},
  body: {fontFamily: fonts.regular, fontSize: 15, lineHeight: 23},
  bodyStrong: {fontFamily: fonts.semibold, fontSize: 15, lineHeight: 22},
  label: {fontFamily: fonts.semibold, fontSize: 14, lineHeight: 20},
  caption: {fontFamily: fonts.medium, fontSize: 13, lineHeight: 18},
  overline: {
    fontFamily: fonts.bold,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
} as const;

export type TypographyVariant = keyof typeof typography;

const shadow = (
  height: number,
  blur: number,
  opacity: number,
  elevation: number,
): ViewStyle =>
  Platform.select<ViewStyle>({
    android: {elevation},
    web: {
      boxShadow: `0px ${height}px ${blur * 2}px rgba(17,24,39,${opacity})`,
    } as ViewStyle,
    default: {
      shadowColor: '#111827',
      shadowOffset: {width: 0, height},
      shadowOpacity: opacity,
      shadowRadius: blur,
    },
  }) as ViewStyle;

export const shadows = {
  sm: shadow(2, 6, 0.06, 2),
  md: shadow(6, 14, 0.08, 4),
  lg: shadow(12, 24, 0.12, 8),
} as const;

export const hitSlop = {top: 8, bottom: 8, left: 8, right: 8};

/**
 * Removes the browser's own focus ring from text inputs on web; the field
 * containers draw a brand-colored focus border instead.
 */
export const inputReset = Platform.select<TextStyle>({
  web: {outlineStyle: 'none'} as TextStyle,
  default: {},
});
