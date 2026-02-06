import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput, Button, Text, HelperText, IconButton } from 'react-native-paper';
import { useSignIn } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme, spacing, fontSize } from '../constants/theme';

export default function ForgotPassword() {
  const { signIn, isLoaded } = useSignIn();
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState<'email' | 'reset'>('email');

  const onRequestReset = async () => {
    if (!isLoaded) return;

    setLoading(true);
    setError('');
    setSuccessMessage('');

    try {
      // First, try to create a new sign-in
      const result = await signIn.create({
        identifier: email,
      });

      // Prepare password reset
      await result.prepareFirstFactor({
        strategy: 'reset_password_email_code',
      });

      setSuccessMessage('Reset code sent to your email');
      setStep('reset');
    } catch (err: any) {
      console.error('Reset request error:', err);
      setError(err.errors?.[0]?.message || err.message || 'Failed to send reset code');
    } finally {
      setLoading(false);
    }
  };

  const onResetPassword = async () => {
    if (!isLoaded) return;

    setLoading(true);
    setError('');

    try {
      const result = await signIn.attemptFirstFactor({
        strategy: 'reset_password_email_code',
        code,
        password,
      });

      if (result.status === 'complete') {
        setSuccessMessage('Password reset successful!');
        setTimeout(() => {
          router.replace('/sign-in');
        }, 2000);
      } else {
        setError('Password reset incomplete. Please try again.');
      }
    } catch (err: any) {
      console.error('Reset password error:', err);
      setError(err.errors?.[0]?.message || err.message || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <IconButton
            icon="arrow-left"
            size={24}
            onPress={() => router.back()}
          />
        </View>

        <View style={styles.formContainer}>
          <Text variant="displaySmall" style={styles.title}>
            {step === 'email' ? 'Forgot Password?' : 'Reset Password'}
          </Text>
          <Text variant="bodyLarge" style={styles.subtitle}>
            {step === 'email'
              ? 'Enter your email to receive a reset code'
              : 'Enter the code and your new password'}
          </Text>

          {step === 'email' ? (
            <>
              <View style={styles.inputContainer}>
                <Text variant="titleMedium" style={styles.label}>
                  Email
                </Text>
                <TextInput
                  mode="outlined"
                  placeholder="Enter your email"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  style={styles.input}
                  outlineStyle={styles.inputOutline}
                />
              </View>

              {error ? (
                <HelperText type="error" visible={!!error}>
                  {error}
                </HelperText>
              ) : null}

              {successMessage ? (
                <HelperText type="info" visible={!!successMessage}>
                  {successMessage}
                </HelperText>
              ) : null}

              <Button
                mode="contained"
                onPress={onRequestReset}
                loading={loading}
                disabled={loading || !email}
                style={styles.button}
                contentStyle={styles.buttonContent}
                labelStyle={styles.buttonLabel}
              >
                Send Reset Code
              </Button>
            </>
          ) : (
            <>
              <View style={styles.inputContainer}>
                <Text variant="titleMedium" style={styles.label}>
                  Reset Code
                </Text>
                <TextInput
                  mode="outlined"
                  placeholder="Enter code from email"
                  value={code}
                  onChangeText={setCode}
                  keyboardType="number-pad"
                  style={styles.input}
                  outlineStyle={styles.inputOutline}
                />
              </View>

              <View style={styles.inputContainer}>
                <Text variant="titleMedium" style={styles.label}>
                  New Password
                </Text>
                <TextInput
                  mode="outlined"
                  placeholder="Enter new password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  style={styles.input}
                  outlineStyle={styles.inputOutline}
                  right={
                    <TextInput.Icon
                      icon={showPassword ? 'eye-off' : 'eye'}
                      onPress={() => setShowPassword(!showPassword)}
                    />
                  }
                />
              </View>

              {error ? (
                <HelperText type="error" visible={!!error}>
                  {error}
                </HelperText>
              ) : null}

              {successMessage ? (
                <HelperText type="info" visible={!!successMessage}>
                  {successMessage}
                </HelperText>
              ) : null}

              <Button
                mode="contained"
                onPress={onResetPassword}
                loading={loading}
                disabled={loading || !code || !password}
                style={styles.button}
                contentStyle={styles.buttonContent}
                labelStyle={styles.buttonLabel}
              >
                Reset Password
              </Button>

              <Button
                mode="text"
                onPress={() => setStep('email')}
                style={styles.backButton}
                labelStyle={styles.backButtonLabel}
              >
                Didn't receive code? Try again
              </Button>
            </>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  content: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.sm,
  },
  formContainer: {
    flex: 1,
    padding: spacing.lg,
  },
  title: {
    fontFamily: 'Inter-Bold',
    marginBottom: spacing.xs,
    fontSize: fontSize.xxl,
  },
  subtitle: {
    color: theme.colors.onSurface,
    marginBottom: spacing.xl,
    fontFamily: 'Inter',
  },
  inputContainer: {
    marginBottom: spacing.md,
  },
  label: {
    fontFamily: 'Inter-Medium',
    marginBottom: spacing.sm,
    color: theme.colors.text,
  },
  input: {
    backgroundColor: theme.colors.surface,
    fontFamily: 'Inter',
  },
  inputOutline: {
    borderRadius: 12,
  },
  button: {
    borderRadius: 12,
    marginTop: spacing.md,
  },
  buttonContent: {
    paddingVertical: spacing.sm,
  },
  buttonLabel: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
  },
  backButton: {
    marginTop: spacing.md,
  },
  backButtonLabel: {
    fontFamily: 'Inter-Medium',
    color: theme.colors.primary,
  },
});
