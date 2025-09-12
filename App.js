import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View, Modal } from 'react-native';

import ButtonComponent from './components/ButtonComponent';
import FlatListComponent from './components/FlatListComponent';
import TextInputComponent from './components/TextInputComponent';
import TouchableOpacityComponent from './components/TouchableOpacityComponent';

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [editedText, setEditedText] = useState('');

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

  const openEditModal = (task) => {
    setSelectedTask(task);
    setEditedText(task.text);
    setModalVisible(true);
  };

  const saveEdit = () => {
    setTasks(prev =>
      prev.map(item =>
        item.id === selectedTask.id ? { ...item, text: editedText } : item
      )
    );
    closeModal();
  };

  const removeTask = () => {
    setTasks(prev => prev.filter(item => item.id !== selectedTask.id));
    closeModal();
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedTask(null);
    setEditedText('');
  };

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <TouchableOpacityComponent onPress={() => toggleTask(item.id)}>
        <Text style={[styles.itemText, item.completed && styles.completed]}>
          {item.text}
        </Text>
      </TouchableOpacityComponent>

      <View style={{ flexDirection: 'row', marginTop: 8 }}>
        <ButtonComponent title="Editar" onPress={() => openEditModal(item)} />
        <ButtonComponent title="Excluir" onPress={() => openEditModal(item)} />
      </View>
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

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalText}>Editar tarefa</Text>
            <TextInputComponent
              value={editedText}
              onChangeText={setEditedText}
              placeholder="Editar tarefa"
            />
            <ButtonComponent title="Salvar" onPress={saveEdit} />
            <ButtonComponent title="Excluir" onPress={removeTask} />
            <ButtonComponent title="Cancelar" onPress={closeModal} />
          </View>
        </View>
      </Modal>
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
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  modalCard: {
    width: '85%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
  },
  modalText: {
    fontSize: 16,
    color: '#111111',
    marginBottom: 12,
  },
});
