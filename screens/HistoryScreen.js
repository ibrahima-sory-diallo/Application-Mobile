import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

export default function HistoryScreen() {
  const [completedTasks, setCompletedTasks] = useState([]);

  useFocusEffect(
    React.useCallback(() => {
      const load = async () => {
        const data = await AsyncStorage.getItem('tasks');
        const allTasks = data ? JSON.parse(data) : [];
        setCompletedTasks(allTasks.filter(task => task.done));
      };
      load();
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Historique des tâches terminées</Text>
      <FlatList
        data={completedTasks}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.taskText}>{item.title}</Text>
            <Text style={styles.dates}>
              Créée : {item.createdAt} | Expire : {item.dueDate}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fffefb' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, color: '#f57c00' },
  item: {
    backgroundColor: '#ffe0b2',
    padding: 12,
    marginVertical: 6,
    borderRadius: 8,
  },
  taskText: { fontSize: 16, fontWeight: '600', color: '#333' },
  dates: { fontSize: 12, color: '#666' },
});
