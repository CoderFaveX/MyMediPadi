import React, { useState } from "react";
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { TextInput, Button, Text, HelperText, Chip } from "react-native-paper";
import { useSignUp } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { theme, spacing, fontSize } from "../constants/theme";
import { Ionicons } from "@expo/vector-icons";

export default function SignUp() {
  const { signUp, setActive, isLoaded } = useSignUp();
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"patient" | "doctor">("patient");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [pendingVerification, setPendingVerification] = useState(false);
  const [code, setCode] = useState("");

  const onSignUpPress = async () => {
    if (!isLoaded) return;

    setLoading(true);
    setError("");

    try {
      await signUp.create({
        firstName,
        lastName,
        emailAddress: email,
        password,
      });

      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
      setPendingVerification(true);
    } catch (err: any) {
      console.error("Sign up error:", err);
      setError(
        err.errors?.[0]?.message ||
          err.message ||
          "Sign up failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const onVerifyPress = async () => {
    if (!isLoaded || !signUp) return;

    setLoading(true);
    setError("");

    try {
      const verificationCode = String(code).trim();

      const completeSignUp = await signUp.attemptEmailAddressVerification({
        code: verificationCode,
      });

      if (completeSignUp.status === "complete") {
        if (completeSignUp.createdSessionId) {
          await setActive({ session: completeSignUp.createdSessionId });
        }

        // TODO: Save role to backend
        // await userService.setupUserRole({ role, additionalInfo: {} });

        router.replace("/(tabs)");
      } else {
        setError("Verification incomplete. Please try again.");
      }
    } catch (err: any) {
      console.error("Verification error:", err);
      setError(
        err.errors?.[0]?.message ||
          err.message ||
          "Verification failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (pendingVerification) {
    return (
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => setPendingVerification(false)}
              style={styles.backButton}
            >
              <Ionicons name="arrow-back" size={24} color="#000" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Verify Email</Text>
            <View style={styles.headerSpacer} />
          </View>

          {/* Verification Icon */}
          <View style={styles.verificationIconContainer}>
            <View style={styles.verificationIconCircle}>
              <Ionicons name="mail-outline" size={48} color="#2563EB" />
            </View>
          </View>

          {/* Content */}
          <View style={styles.contentContainer}>
            <Text style={styles.verifyTitle}>Check Your Email</Text>
            <Text style={styles.verifySubtitle}>
              We sent a verification code to{"\n"}
              <Text style={styles.emailHighlight}>{email}</Text>
            </Text>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Verification Code</Text>
              <TextInput
                mode="outlined"
                placeholder="Enter 6-digit code"
                placeholderTextColor="#9CA3AF"
                value={code}
                onChangeText={setCode}
                keyboardType="number-pad"
                textContentType="oneTimeCode"
                autoComplete="sms-otp"
                maxLength={6}
                style={styles.input}
                outlineStyle={styles.inputOutline}
                outlineColor="#E5E7EB"
                activeOutlineColor="#3B82F6"
                theme={{
                  fonts: {
                    bodyLarge: {
                      fontFamily: "Inter",
                    },
                  },
                }}
              />
            </View>

            {error ? (
              <HelperText type="error" visible={!!error} style={styles.errorText}>
                {error}
              </HelperText>
            ) : null}

            <Button
              mode="contained"
              onPress={onVerifyPress}
              loading={loading}
              disabled={loading || !code || code.length < 4}
              style={styles.verifyButton}
              contentStyle={styles.verifyButtonContent}
              labelStyle={styles.verifyButtonLabel}
              buttonColor="#2563EB"
            >
              Verify Email
            </Button>

            <View style={styles.resendContainer}>
              <Text style={styles.resendText}>Didn't receive the code? </Text>
              <TouchableOpacity>
                <Text style={styles.resendLink}>Resend</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Create Account</Text>
          <View style={styles.headerSpacer} />
        </View>

        {/* Header Image */}
        <View style={styles.imageContainer}>
          <Image
            source={require("../assets/image.jpg")}
            style={styles.headerImage}
            resizeMode="cover"
          />
          <View style={styles.imageOverlay}>
            <Text style={styles.logoText}>MediConnect</Text>
            <Text style={styles.tagline}>Join Our Community</Text>
          </View>
        </View>

        {/* Content */}
        <View style={styles.contentContainer}>
          <Text style={styles.welcomeTitle}>Get Started</Text>
          <Text style={styles.subtitle}>
            Create your account to access MediConnect
          </Text>

          {/* Role Selection */}
          <View style={styles.roleContainer}>
            <Text style={styles.label}>I am a:</Text>
            <View style={styles.roleChips}>
              <TouchableOpacity
                style={[
                  styles.roleChip,
                  role === "patient" && styles.roleChipSelected,
                ]}
                onPress={() => setRole("patient")}
              >
                <Ionicons
                  name="person-outline"
                  size={20}
                  color={role === "patient" ? "#2563EB" : "#6B7280"}
                />
                <Text
                  style={[
                    styles.roleChipText,
                    role === "patient" && styles.roleChipTextSelected,
                  ]}
                >
                  Patient
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.roleChip,
                  role === "doctor" && styles.roleChipSelected,
                ]}
                onPress={() => setRole("doctor")}
              >
                <Ionicons
                  name="medkit-outline"
                  size={20}
                  color={role === "doctor" ? "#2563EB" : "#6B7280"}
                />
                <Text
                  style={[
                    styles.roleChipText,
                    role === "doctor" && styles.roleChipTextSelected,
                  ]}
                >
                  Doctor
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Name Inputs */}
          <View style={styles.rowInputs}>
            <View style={[styles.inputContainer, { flex: 1, marginRight: 8 }]}>
              <Text style={styles.label}>First Name</Text>
              <TextInput
                mode="outlined"
                placeholder="John"
                placeholderTextColor="#9CA3AF"
                value={firstName}
                onChangeText={setFirstName}
                autoCapitalize="words"
                style={styles.input}
                outlineStyle={styles.inputOutline}
                outlineColor="#E5E7EB"
                activeOutlineColor="#3B82F6"
                theme={{
                  fonts: {
                    bodyLarge: {
                      fontFamily: "Inter",
                    },
                  },
                }}
              />
            </View>
            <View style={[styles.inputContainer, { flex: 1 }]}>
              <Text style={styles.label}>Last Name</Text>
              <TextInput
                mode="outlined"
                placeholder="Doe"
                placeholderTextColor="#9CA3AF"
                value={lastName}
                onChangeText={setLastName}
                autoCapitalize="words"
                style={styles.input}
                outlineStyle={styles.inputOutline}
                outlineColor="#E5E7EB"
                activeOutlineColor="#3B82F6"
                theme={{
                  fonts: {
                    bodyLarge: {
                      fontFamily: "Inter",
                    },
                  },
                }}
              />
            </View>
          </View>

          {/* Email Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email</Text>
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
            <Text style={styles.label}>Password</Text>
            <TextInput
              mode="outlined"
              placeholder="Create a password"
              placeholderTextColor="#9CA3AF"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoComplete="password-new"
              style={styles.input}
              outlineStyle={styles.inputOutline}
              outlineColor="#E5E7EB"
              activeOutlineColor="#3B82F6"
              theme={{
                fonts: {
                  bodyLarge: {
                    fontFamily: "Inter",
                  },
                }}
              }
              right={
                <TextInput.Icon
                  icon={showPassword ? "eye-off-outline" : "eye-off"}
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

          {/* Sign Up Button */}
          <Button
            mode="contained"
            onPress={onSignUpPress}
            loading={loading}
            disabled={loading || !email || !password || !firstName || !lastName}
            style={styles.signUpButton}
            contentStyle={styles.signUpButtonContent}
            labelStyle={styles.signUpButtonLabel}
            buttonColor="#2563EB"
          >
            Create Account
          </Button>

          {/* Sign In Link */}
          <View style={styles.signInContainer}>
            <Text style={styles.signInText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.back()}>
              <Text style={styles.signInLink}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: Platform.OS === "ios" ? 60 : 16,
    paddingBottom: 16,
    backgroundColor: "#FFFFFF",
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontFamily: "Inter-SemiBold",
    fontSize: 20,
    color: "#000000",
  },
  headerSpacer: {
    width: 40,
  },
  imageContainer: {
    width: "100%",
    height: 200,
    position: "relative",
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    overflow: "hidden",
    alignSelf: "center",
    maxWidth: "92%",
  },
  headerImage: {
    width: "100%",
    height: "100%",
  },
  imageOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    width: "100%",
    padding: 16,
  },
  logoText: {
    color: "#FFFFFF",
    fontFamily: "Inter-Medium",
    fontSize: 14,
    marginBottom: 4,
  },
  tagline: {
    color: "#FFFFFF",
    fontFamily: "Inter-Bold",
    fontSize: 24,
    lineHeight: 32,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 32,
    backgroundColor: "#FFFFFF",
  },
  welcomeTitle: {
    fontFamily: "Inter-Bold",
    fontSize: 28,
    color: "#000000",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    color: "#6B7280",
    fontSize: 15,
    fontFamily: "Inter",
    textAlign: "center",
    marginBottom: 24,
  },
  roleContainer: {
    marginBottom: 20,
  },
  roleChips: {
    flexDirection: "row",
    gap: 12,
  },
  roleChip: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
    gap: 8,
  },
  roleChipSelected: {
    borderColor: "#2563EB",
    backgroundColor: "#EFF6FF",
  },
  roleChipText: {
    fontFamily: "Inter-Medium",
    fontSize: 15,
    color: "#6B7280",
  },
  roleChipTextSelected: {
    color: "#2563EB",
  },
  rowInputs: {
    flexDirection: "row",
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontFamily: "Inter-SemiBold",
    fontSize: 15,
    marginBottom: 8,
    color: "#000000",
  },
  input: {
    backgroundColor: "#FFFFFF",
    fontFamily: "Inter",
    fontSize: 15,
  },
  inputOutline: {
    borderRadius: 12,
    borderWidth: 1,
  },
  errorText: {
    fontFamily: "Inter",
  },
  signUpButton: {
    borderRadius: 12,
    marginTop: 8,
    marginBottom: 16,
    elevation: 0,
  },
  signUpButtonContent: {
    paddingVertical: 8,
    height: 56,
  },
  signUpButtonLabel: {
    fontSize: 16,
    fontFamily: "Inter-SemiBold",
    color: "#FFFFFF",
  },
  signInContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },
  signInText: {
    fontFamily: "Inter",
    fontSize: 15,
    color: "#6B7280",
  },
  signInLink: {
    fontFamily: "Inter-SemiBold",
    fontSize: 15,
    color: "#2563EB",
  },
  
  // Verification Screen Styles
  verificationIconContainer: {
    alignItems: "center",
    paddingVertical: 40,
  },
  verificationIconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#EFF6FF",
    alignItems: "center",
    justifyContent: "center",
  },
  verifyTitle: {
    fontFamily: "Inter-Bold",
    fontSize: 28,
    color: "#000000",
    marginBottom: 12,
    textAlign: "center",
  },
  verifySubtitle: {
    color: "#6B7280",
    fontSize: 15,
    fontFamily: "Inter",
    textAlign: "center",
    marginBottom: 32,
    lineHeight: 22,
  },
  emailHighlight: {
    color: "#2563EB",
    fontFamily: "Inter-SemiBold",
  },
  verifyButton: {
    borderRadius: 12,
    marginTop: 8,
    elevation: 0,
  },
  verifyButtonContent: {
    paddingVertical: 8,
    height: 56,
  },
  verifyButtonLabel: {
    fontSize: 16,
    fontFamily: "Inter-SemiBold",
    color: "#FFFFFF",
  },
  resendContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  resendText: {
    fontFamily: "Inter",
    fontSize: 15,
    color: "#6B7280",
  },
  resendLink: {
    fontFamily: "Inter-SemiBold",
    fontSize: 15,
    color: "#2563EB",
  },
});