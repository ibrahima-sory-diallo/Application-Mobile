import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const navigation = useNavigation();
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadTasks();
    });
    return unsubscribe;
  }, [navigation]);

  const loadTasks = async () => {
    const data = await AsyncStorage.getItem('tasks');
    if (data) setTasks(JSON.parse(data));
  };

  const tasksInProgress = tasks.filter(t => !t.done);
  const tasksDone = tasks.filter(t => t.done);

  const toggleComplete = async (index) => {
    const updated = [...tasks];
    updated[index].done = !updated[index].done;
    setTasks(updated);
    await AsyncStorage.setItem('tasks', JSON.stringify(updated));
  };

  const deleteTask = async (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
    await AsyncStorage.setItem('tasks', JSON.stringify(updated));
  };

  const renderItem = ({ item, index }) => (
    !item.done && (
      <View style={styles.task}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.date}>Créée: {item.createdAt}</Text>
          <Text style={styles.date}>Expire: {item.expiresAt}</Text>
        </View>
        <View style={styles.buttons}>
          <Button title="✔️" onPress={() => toggleComplete(index)} />
          <Button title="❌" onPress={() => deleteTask(index)} />
        </View>
      </View>
    )
  );

  return (
    <View style={styles.container}>
      <View style={styles.summaryBox}>
        <Text style={styles.summaryText}>En cours: {tasksInProgress.length}</Text>
        <Text style={styles.summaryText}>Terminées: {tasksDone.length}</Text>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.empty}>Aucune tâche en cours</Text>}
      />

      <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('AjouterTache')}>
        <Text style={styles.addButtonText}>➕ Ajouter une nouvelle tâche</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  summaryBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'orange',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  summaryText: { color: '#fff', fontWeight: 'bold' },
  task: {
    backgroundColor: '#ffe5b4',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: { fontWeight: 'bold', fontSize: 16 },
  date: { fontSize: 12, color: '#444' },
  buttons: { flexDirection: 'row', gap: 10 },
  addButton: {
    marginTop: 20,
    backgroundColor: 'orange',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  addButtonText: { color: '#fff', fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: 50, color: '#999' },
});
