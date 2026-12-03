import React, {useState} from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';

import {AppText, Button, TextField} from '../components';
import {DEMO_USER} from '../data/user';
import {useSession} from '../state/session';
import {colors, hitSlop, radius, screenPadding, spacing} from '../theme';

type Mode = 'signIn' | 'signUp';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_PASSWORD = 8;

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  terms?: string;
}

const validate = (
  mode: Mode,
  values: {
    name: string;
    email: string;
    password: string;
    acceptedTerms: boolean;
  },
): FormErrors => {
  const errors: FormErrors = {};
  if (mode === 'signUp' && values.name.trim().length < 2) {
    errors.name = 'Ingresá tu nombre.';
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Ingresá un email válido.';
  }
  if (values.password.length < MIN_PASSWORD) {
    errors.password = `La contraseña debe tener al menos ${MIN_PASSWORD} caracteres.`;
  }
  if (mode === 'signUp' && !values.acceptedTerms) {
    errors.terms = 'Necesitás aceptar los términos para continuar.';
  }
  return errors;
};

const AuthScreen = () => {
  const insets = useSafeAreaInsets();
  const {signIn} = useSession();
  const [mode, setMode] = useState<Mode>('signIn');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isSignUp = mode === 'signUp';
  const errors = validate(mode, {name, email, password, acceptedTerms});
  const visibleErrors: FormErrors = submitted ? errors : {};

  const handleSubmit = () => {
    setSubmitted(true);
    if (Object.keys(errors).length === 0) {
      signIn(email.trim(), isSignUp ? name : undefined);
    }
  };

  const switchMode = () => {
    setMode(isSignUp ? 'signIn' : 'signUp');
    setSubmitted(false);
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + spacing.xxxl,
            paddingBottom: insets.bottom + spacing.xl,
          },
        ]}>
        <View style={styles.brand}>
          <View style={styles.logo}>
            <Ionicons name="compass" size={26} color={colors.textOnDark} />
          </View>
          <AppText variant="heading">Travesía</AppText>
        </View>

        <AppText variant="display" accessibilityRole="header">
          {isSignUp ? 'Creá tu cuenta' : 'Te damos la bienvenida'}
        </AppText>
        <AppText
          variant="body"
          color={colors.textMuted}
          style={styles.subtitle}>
          {isSignUp
            ? 'Guardá destinos, armá tus viajes y recibí recomendaciones a tu medida.'
            : 'Ingresá para seguir planeando tu próximo viaje.'}
        </AppText>

        {isSignUp && (
          <TextField
            label="Nombre"
            icon="person-outline"
            placeholder="Tu nombre y apellido"
            autoCapitalize="words"
            autoComplete="name"
            textContentType="name"
            value={name}
            onChangeText={setName}
            error={visibleErrors.name}
            style={styles.field}
          />
        )}
        <TextField
          label="Email"
          icon="mail-outline"
          placeholder="nombre@email.com"
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          textContentType="emailAddress"
          value={email}
          onChangeText={setEmail}
          error={visibleErrors.email}
          style={styles.field}
        />
        <TextField
          label="Contraseña"
          icon="lock-closed-outline"
          placeholder={isSignUp ? 'Al menos 8 caracteres' : 'Tu contraseña'}
          secureTextEntry
          autoCapitalize="none"
          autoComplete={isSignUp ? 'password-new' : 'password'}
          textContentType={isSignUp ? 'newPassword' : 'password'}
          value={password}
          onChangeText={setPassword}
          onSubmitEditing={handleSubmit}
          error={visibleErrors.password}
          style={styles.field}
        />

        {isSignUp && (
          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{checked: acceptedTerms}}
            onPress={() => setAcceptedTerms((value) => !value)}
            style={styles.terms}>
            <View
              style={[
                styles.checkbox,
                acceptedTerms && styles.checkboxChecked,
                Boolean(visibleErrors.terms) && styles.checkboxError,
              ]}>
              {acceptedTerms && (
                <Ionicons
                  name="checkmark"
                  size={14}
                  color={colors.textOnDark}
                />
              )}
            </View>
            <AppText
              variant="caption"
              color={colors.textMuted}
              style={styles.termsText}>
              Acepto los{' '}
              <AppText variant="caption" color={colors.text}>
                Términos y condiciones
              </AppText>{' '}
              y la{' '}
              <AppText variant="caption" color={colors.text}>
                Política de privacidad
              </AppText>
              .
            </AppText>
          </Pressable>
        )}
        {visibleErrors.terms && (
          <AppText
            variant="caption"
            color={colors.danger}
            style={styles.termsError}>
            {visibleErrors.terms}
          </AppText>
        )}

        <Button
          label={isSignUp ? 'Crear cuenta' : 'Ingresar'}
          onPress={handleSubmit}
          style={styles.submit}
        />

        <View style={styles.divider}>
          <View style={styles.line} />
          <AppText
            variant="caption"
            color={colors.textSubtle}
            style={styles.dividerText}>
            o continuá con
          </AppText>
          <View style={styles.line} />
        </View>

        <View style={styles.socialRow}>
          <Button
            label="Google"
            icon="logo-google"
            variant="secondary"
            style={styles.social}
            onPress={() => signIn(DEMO_USER.email)}
          />
          <View style={{width: spacing.sm}} />
          <Button
            label="Apple"
            icon="logo-apple"
            variant="secondary"
            style={styles.social}
            onPress={() => signIn(DEMO_USER.email)}
          />
        </View>

        <View style={styles.footer}>
          <AppText variant="body" color={colors.textMuted}>
            {isSignUp ? '¿Ya tenés cuenta? ' : '¿No tenés cuenta? '}
          </AppText>
          <Pressable
            accessibilityRole="button"
            hitSlop={hitSlop}
            onPress={switchMode}>
            <AppText variant="bodyStrong" color={colors.primary}>
              {isSignUp ? 'Ingresá' : 'Registrate'}
            </AppText>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: screenPadding,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    marginRight: spacing.sm,
  },
  subtitle: {
    marginTop: spacing.xs,
    marginBottom: spacing.xl,
  },
  field: {
    marginBottom: spacing.md,
  },
  terms: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xxs,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
    backgroundColor: colors.surface,
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  checkboxError: {
    borderColor: colors.danger,
  },
  termsText: {
    flex: 1,
  },
  termsError: {
    marginTop: 6,
  },
  submit: {
    marginTop: spacing.xl,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.xl,
  },
  line: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.borderStrong,
  },
  dividerText: {
    marginHorizontal: spacing.sm,
  },
  socialRow: {
    flexDirection: 'row',
  },
  social: {
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: spacing.xxl,
  },
});

export default AuthScreen;
