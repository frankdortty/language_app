// TermsOfServiceScreen.js
import React from 'react';
import { ScrollView, Text, StyleSheet, View } from 'react-native';

const TermsOfServiceScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Terms of Service</Text>
      </View>

      <Text style={styles.text}>
        By using our app, you agree to the following terms and conditions.
      </Text>

      <Text style={styles.sectionTitle}>1. Acceptance of Terms</Text>
      <Text style={styles.text}>
        By accessing and using our app, you agree to comply with these terms. If you do not 
        agree, please do not use the app.
      </Text>

      <Text style={styles.sectionTitle}>2. User Responsibilities</Text>
      <Text style={styles.text}>
        You agree to use the app only for lawful purposes and not engage in any activity 
        that may harm the app or other users.
      </Text>

      <Text style={styles.sectionTitle}>3. Limitation of Liability</Text>
      <Text style={styles.text}>
        We are not liable for any damages arising from your use of the app, including but not 
        limited to data loss or unauthorized access.
      </Text>

      <Text style={styles.sectionTitle}>4. Changes to Terms</Text>
      <Text style={styles.text}>
        We reserve the right to modify these terms at any time. Updates will be posted in 
        this section.
      </Text>

      <Text style={styles.sectionTitle}>5. Contact Us</Text>
      <Text style={styles.text}>
        If you have any questions regarding these terms, please reach out to us at 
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

export default TermsOfServiceScreen;