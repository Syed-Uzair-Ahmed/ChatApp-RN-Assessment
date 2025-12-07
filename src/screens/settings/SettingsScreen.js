import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';

function SettingsScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.infoRow}>
          <Text style={styles.label}>App Name</Text>
          <Text style={styles.value}>ChatApp</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Version</Text>
          <Text style={styles.value}>1.0.0</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Developer</Text>
          <Text style={styles.value}>Syed Uzair Ahmed</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Technical Stack</Text>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Framework</Text>
          <Text style={styles.value}>React Native</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>State Management</Text>
          <Text style={styles.value}>Zustand</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>API Caching</Text>
          <Text style={styles.value}>React Query</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  section: {
    padding: 20,
    borderBottomWidth: 8,
    borderBottomColor: '#f5f5f5',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  label: {
    fontSize: 16,
    color: '#666',
  },
  value: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
});

export default SettingsScreen;