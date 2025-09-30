import React, { useState } from 'react';
import {
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  StatusBar,
  View,
  ScrollView
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import * as Animatable from 'react-native-animatable';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const handleLogin = async () => {
    if (!email) {
      Alert.alert('Error', 'Please enter your email');
      return;
    }

    if (!isValidEmail(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    setIsLoading(true);

    try {
      if (!otpSent) {
        // Simulate sending OTP
        await new Promise(resolve => setTimeout(resolve, 1500));
        setOtpSent(true);
        Alert.alert('OTP Sent', 'Check your email for the OTP');
      } else {
        if (!otp) {
          Alert.alert('Error', 'Please enter the OTP');
          return;
        }

        if (otp.length !== 6) {
          Alert.alert('Error', 'OTP must be 6 digits');
          return;
        }

        // Simulate verifying OTP
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Mock OTP check
        if (otp === '123456') {
          Alert.alert('Success', 'Login successful!');
          navigation.navigate('Home');
        } else {
          Alert.alert('Error', 'Invalid OTP');
        }
      }
    } catch (_error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (!email) {
      Alert.alert('Error', 'Email is required to resend OTP');
      return;
    }

    setIsLoading(true);
    try {
      // Simulate resending OTP
      await new Promise(resolve => setTimeout(resolve, 1500));
      Alert.alert('OTP Resent', 'New OTP has been sent to your email');
    } catch (_error) {
      Alert.alert('Error', 'Failed to resend OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Animatable.View animation="fadeInDown" duration={700} style={styles.header}>
          <Text style={styles.title}>Welcome back</Text>
          <Text style={styles.subtitle}>Sign in with OTP</Text>
        </Animatable.View>

        <Animatable.View animation="fadeInUp" delay={200} style={styles.form}>
          <Text style={styles.inputLabel}>Email Address</Text>
          <Animatable.View animation="fadeInLeft" delay={300} style={styles.inputContainer}>
            <Icon name="envelope" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#aaa"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              editable={!isLoading && !otpSent}
            />
          </Animatable.View>

          {otpSent && (
            <Animatable.View animation="fadeInUp" duration={500}>
              <View style={styles.otpHeader}>
                <Text style={styles.inputLabel}>Enter OTP</Text>
                <TouchableOpacity onPress={handleResendOtp} disabled={isLoading}>
                  <Text style={[styles.resendText, isLoading && styles.resendDisabled]}>
                    Resend OTP
                  </Text>
                </TouchableOpacity>
              </View>
              <Animatable.View animation="fadeInLeft" delay={400} style={styles.inputContainer}>
                <Icon name="key" size={20} color="#666" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="6-digit OTP"
                  placeholderTextColor="#aaa"
                  value={otp}
                  onChangeText={setOtp}
                  keyboardType="numeric"
                  maxLength={6}
                  editable={!isLoading}
                />
              </Animatable.View>
            </Animatable.View>
          )}

          <Animatable.View animation="zoomIn" delay={500}>
            <TouchableOpacity
              style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
              onPress={handleLogin}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.loginButtonText}>
                  {otpSent ? 'Verify OTP' : 'Send OTP'}
                </Text>
              )}
            </TouchableOpacity>
          </Animatable.View>

          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.orText}>or continue with</Text>
            <View style={styles.divider} />
          </View>
          
          <Animatable.View animation="fadeInUp" delay={600} style={styles.socialButtons}>
            <TouchableOpacity style={styles.socialBtn} disabled={isLoading}>
              <Icon name="google" size={20} color="#DB4437" style={styles.socialIcon} />
              <Text style={styles.socialText}>Google</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.socialBtn} disabled={isLoading}>
              <Icon name="apple" size={20} color="#000" style={styles.socialIcon} />
              <Text style={styles.socialText}>Apple</Text>
            </TouchableOpacity>
          </Animatable.View>
        </Animatable.View>

        <Animatable.Text animation="fadeInUp" delay={900} style={styles.termsText}>
          By continuing, you agree to our{' '}
          <Text style={styles.link} onPress={() => navigation.navigate('TermsOfService')}>
            Terms of Service
          </Text>
          {' '}and{' '}
          <Text style={styles.link} onPress={() => navigation.navigate('PrivacyPolicy')}>
            Privacy Policy
          </Text>
        </Animatable.Text>
      </ScrollView>
      <StatusBar hidden/>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 25,
    justifyContent: 'center',
  },
  header: {
    marginBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    marginBottom: 8,
    fontWeight: '700',
    textAlign: 'center',
    color: '#000',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    fontWeight: '400',
  },
  form: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#444',
    marginBottom: 8,
    marginLeft: 5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e1e1e1',
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 20,
    backgroundColor: '#fafafa',
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: Platform.OS === 'ios' ? 14 : 10,
    color: '#000',
    fontWeight: '400',
  },
  otpHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  resendText: {
    fontSize: 14,
    color: '#1a73e8',
    fontWeight: '500',
  },
  resendDisabled: {
    opacity: 0.5,
  },
  loginButton: {
    backgroundColor: '#000',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 25,
    justifyContent: 'center',
    minHeight: 56,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  loginButtonDisabled: {
    opacity: 0.7,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#e1e1e1',
  },
  orText: {
    paddingHorizontal: 10,
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  socialBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#e1e1e1',
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    width: '48%',
    justifyContent: 'center',
  },
  socialIcon: {
    marginRight: 8,
  },
  socialText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000',
  },
  termsText: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
    lineHeight: 18,
    marginHorizontal: 10,
  },
  link: {
    textDecorationLine: 'underline',
    fontWeight: '500',
    color: '#1a73e8',
  },
});

export default LoginScreen;