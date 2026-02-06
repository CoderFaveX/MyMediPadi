import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Image, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { TextInput, Button, Text, HelperText } from 'react-native-paper';
import { useSignIn } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { theme, spacing, fontSize } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { useUser } from '@clerk/clerk-expo';

export default function SignIn() {
  const { signIn, setActive, isLoaded } = useSignIn();
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const {isSignedIn, isLoaded: userLoaded} = useUser();

  useEffect(() => {
    if (userLoaded && isSignedIn) {
      router.replace('/(tabs)');
    }
  }, [userLoaded, isSignedIn]);

  const onSignInPress = async () => {
    if (!isLoaded) return;

    setLoading(true);
    setError('');

    try {      
      const completeSignIn = await signIn.create({
        identifier: email,
        password,
      });

      if (completeSignIn.status === 'complete') {
        await setActive({ session: completeSignIn.createdSessionId });
        router.replace('/(tabs)');
      } else {
        setError('Sign in requires additional verification.');
      }
    } catch (err: any) {
      console.error('Sign in error:', err);
      setError(err.errors?.[0]?.message || err.message || 'Sign in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header with back button */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
          <Text variant="headlineSmall" style={styles.headerTitle}>
            Sign In
          </Text>
          <View style={styles.headerSpacer} />
        </View>

        {/* Header Image */}
        <View style={styles.imageContainer}>
          <Image
            source={require('../assets/image.png')}
            style={styles.headerImage}
            resizeMode="cover"
          />
          <View style={styles.imageOverlay}>
            <Text style={styles.logoText}>
              MyMediPadi
            </Text>
            <Text style={styles.tagline}>
              Your Health, Your Hands
            </Text>
          </View>
        </View>

        {/* Welcome Section */}
        <View style={styles.contentContainer}>
          <Text style={styles.welcomeTitle}>
            Welcome Back
          </Text>
          <Text style={styles.subtitle}>
            Enter your details to access your records
          </Text>

          {/* Email Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>
              Email
            </Text>
            <TextInput
              mode="outlined"
              placeholder="Enter your email"
              placeholderTextColor="#9CA3AF"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              style={styles.input}
              outlineStyle={styles.inputOutline}
              outlineColor="#E5E7EB"
              activeOutlineColor="#3B82F6"
              theme={{
                fonts: {
                  bodyLarge: {
                    fontFamily: 'Inter',
                  },
                },
              }}
            />
          </View>

          {/* Password Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>
              Password
            </Text>
            <TextInput
              mode="outlined"
              placeholder="Enter your password"
              placeholderTextColor="#9CA3AF"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoComplete="password"
              style={styles.input}
              outlineStyle={styles.inputOutline}
              outlineColor="#E5E7EB"
              activeOutlineColor="#3B82F6"
              theme={{
                fonts: {
                  bodyLarge: {
                    fontFamily: 'Inter',
                  },
                },
              }}
              right={
                <TextInput.Icon
                  icon={showPassword ? 'eye-off-outline' : 'eye-off'}
                  onPress={() => setShowPassword(!showPassword)}
                  color="#6B7280"
                />
              }
            />
          </View>

          {error ? (
            <HelperText type="error" visible={!!error} style={styles.errorText}>
              {error}
            </HelperText>
          ) : null}

          {/* Forgot Password */}
          <TouchableOpacity onPress={() => router.push('/forgot-password')}>
            <Text style={styles.forgotPassword}>
              Forgot Password?
            </Text>
          </TouchableOpacity>

          {/* Sign In Button */}
          <Button
            mode="contained"
            onPress={onSignInPress}
            loading={loading}
            disabled={loading || !email || !password}
            style={styles.signInButton}
            contentStyle={styles.signInButtonContent}
            labelStyle={styles.signInButtonLabel}
            buttonColor="#2563EB"
          >
            Sign In
          </Button>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>
              Or
            </Text>
            <View style={styles.divider} />
          </View>

          {/* Create Account Button */}
          <Button
            mode="outlined"
            onPress={() => router.push('/sign-up')}
            style={styles.createAccountButton}
            contentStyle={styles.createAccountButtonContent}
            labelStyle={styles.createAccountButtonLabel}
          >
            Create Account
          </Button>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 60 : 16,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 20,
    color: '#000000',
  },
  headerSpacer: {
    width: 40,
  },
  imageContainer: {
    width: '100%',
    height: 240,
    position: 'relative',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    overflow: 'hidden',
    alignSelf: 'center',
    maxWidth: '92%',
  },
  headerImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    width: '100%',
    padding: 16,
    bottom: 0,
    left: 0,
  },
  logoText: {
    color: '#FFFFFF',
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    marginBottom: 4,
  },
  tagline: {
    color: '#FFFFFF',
    fontFamily: 'Inter-Bold',
    fontSize: 28,
    lineHeight: 36,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
    backgroundColor: '#FFFFFF',
  },
  welcomeTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 32,
    color: '#000000',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    color: '#6B7280',
    fontSize: 16,
    fontFamily: 'Inter',
    textAlign: 'center',
    marginBottom: 32,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    marginBottom: 8,
    color: '#000000',
  },
  input: {
    backgroundColor: '#FFFFFF',
    fontFamily: 'Inter',
    fontSize: 16,
  },
  inputOutline: {
    borderRadius: 12,
    borderWidth: 1,
  },
  errorText: {
    fontFamily: 'Inter',
  },
  forgotPassword: {
    color: '#2563EB',
    fontSize: 15,
    textAlign: 'right',
    marginTop: -8,
    marginBottom: 24,
    fontFamily: 'Inter-Medium',
  },
  signInButton: {
    borderRadius: 12,
    marginBottom: 20,
    elevation: 0,
  },
  signInButtonContent: {
    paddingVertical: 8,
    height: 56,
  },
  signInButtonLabel: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  dividerText: {
    marginHorizontal: 16,
    color: '#9CA3AF',
    fontSize: 14,
    fontFamily: 'Inter',
  },
  createAccountButton: {
    borderRadius: 12,
    borderColor: '#2563EB',
    borderWidth: 1.5,
    backgroundColor: '#FFFFFF',
    marginBottom: 32,
  },
  createAccountButtonContent: {
    paddingVertical: 8,
    height: 56,
  },
  createAccountButtonLabel: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#2563EB',
  },
});