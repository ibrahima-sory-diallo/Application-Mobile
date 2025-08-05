import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

export default function AddTaskScreen() {
  const [title, setTitle] = useState('');
  const [expiresAt, setExpiresAt] = useState('');
  const navigation = useNavigation();

  const addTask = async () => {
    if (!title || !expiresAt) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
      return;
    }
    const newTask = {
      title,
      done: false,
      createdAt: new Date().toLocaleDateString(),
      expiresAt,
    };
    const data = await AsyncStorage.getItem('tasks');
    const tasks = data ? JSON.parse(data) : [];
    const newTasks = [...tasks, newTask];
    await AsyncStorage.setItem('tasks', JSON.stringify(newTasks));
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Nom de la tâche"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <TextInput
        placeholder="Date d'expiration (ex: 31/12/2025)"
        value={expiresAt}
        onChangeText={setExpiresAt}
        style={styles.input}
      />
      <Button title="Ajouter la tâche" color="orange" onPress={addTask} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#fff' },
  input: {
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 15,
    padding: 10,
    borderRadius: 5,
  },
});
