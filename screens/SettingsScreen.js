import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Paramètres</Text>
      <Text style={styles.subtext}>Ici vous pourrez bientôt gérer vos préférences.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 24,
    color: '#f57c00', // orange
    fontWeight: 'bold',
  },
  subtext: {
    fontSize: 16,
    marginTop: 10,
    color: '#888',
  },
});
