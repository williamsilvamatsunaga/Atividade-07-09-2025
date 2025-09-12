import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import ButtonComponent from './components/ButtonComponent';
import FlatListComponent from './components/FlatListComponent';
import TextInputComponent from './components/TextInputComponent';
import TouchableOpacityComponent from './components/TouchableOpacityComponent';

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim().length > 0) {
      setTasks([...tasks, { id: Date.now().toString(), text: task, completed: false }]);
      setTask('');
    }
  };

  const toggleTask = (id) => {
    setTasks(prev =>
      prev.map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <TouchableOpacityComponent onPress={() => toggleTask(item.id)}>
        <Text style={[styles.itemText, item.completed && styles.completed]}>
          {item.text}
        </Text>
      </TouchableOpacityComponent>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <View style={styles.inputRow}>
        <TextInputComponent
          value={task}
          onChangeText={setTask}
          placeholder="Digite uma tarefa"
        />
        <ButtonComponent title="ADICIONAR" onPress={addTask} />
      </View>

      <FlatListComponent
        data={tasks}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>Nenhuma tarefa</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  item: {
    padding: 12,
    marginVertical: 5,
    backgroundColor: '#f2f2f2',
    borderRadius: 5,
  },
  itemText: {
    fontSize: 16,
  },
  completed: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
  empty: {
    textAlign: 'center',
    marginTop: 20,
    color: 'gray',
  },
});
