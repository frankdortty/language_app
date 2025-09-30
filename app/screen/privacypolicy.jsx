// PrivacyPolicyScreen.js
import React from 'react';
import { ScrollView, Text, StyleSheet, View } from 'react-native';

const PrivacyPolicyScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Privacy Policy</Text>
      </View>
      <Text style={styles.text}>
        Your privacy is important to us. This Privacy Policy explains how we collect, use, 
        and protect your information when you use our app.
      </Text>

      <Text style={styles.sectionTitle}>1. Information We Collect</Text>
      <Text style={styles.text}>
        We may collect personal information such as your email address, phone number, and 
        usage data to provide you with our services.
      </Text>

      <Text style={styles.sectionTitle}>2. How We Use Information</Text>
      <Text style={styles.text}>
        The collected information is used to improve our services, provide customer support, 
        and send important updates.
      </Text>

      <Text style={styles.sectionTitle}>3. Data Security</Text>
      <Text style={styles.text}>
        We take appropriate security measures to protect your personal information from 
        unauthorized access or disclosure.
      </Text>

      <Text style={styles.sectionTitle}>4. Contact Us</Text>
      <Text style={styles.text}>
        If you have any questions about this Privacy Policy, please contact us at 
        support@example.com.
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  header: {
    marginBottom: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 8,
    color: '#111',
  },
  text: {
    fontSize: 15,
    color: '#444',
    lineHeight: 22,
  },
});

export default PrivacyPolicyScreen;