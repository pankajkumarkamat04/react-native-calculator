
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaView,
} from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Home from './pages/Home';
import History from './pages/History';

const Stack = createNativeStackNavigator()

function App() {
  const isDarkMode = useColorScheme() === 'dark';


  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='home'>
        <Stack.Screen name="home" component={Home} options={{ headerShown: false }}  />
        <Stack.Screen name="history" component={History} options={{ headerShown: false }}  />
      </Stack.Navigator>
    </NavigationContainer >
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
