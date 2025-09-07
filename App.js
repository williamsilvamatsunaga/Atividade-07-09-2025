import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import ActivityIndicatorComponent from './components/ActivityIndicatorComponent'
import ButtonComponent from './components/ButtonComponent';
import FlatListComponent from './components/FlatListComponent';
import ImageComponent from './components/ImageComponent';
import ModalComponent from './components/ModalComponent';
import SafeAreaViewComponent from './components/SafeAreaViewComponent'
import ScrollViewComponent from './components/ScrollViewComponent'
import TextInputComponent from './components/TextInputComponent'
import TouchableOpacityComponent from './components/TouchableOpacityComponent'
import { ScrollView } from 'react-native-web';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.container}>
          <ActivityIndicatorComponent></ActivityIndicatorComponent>
          <ButtonComponent></ButtonComponent>
          <FlatListComponent></FlatListComponent>
          <ImageComponent></ImageComponent>
          <ModalComponent></ModalComponent>
          <SafeAreaViewComponent></SafeAreaViewComponent>
          <ScrollViewComponent></ScrollViewComponent>
          <TextInputComponent></TextInputComponent>
          <TouchableOpacityComponent></TouchableOpacityComponent>
        </View>
      </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
