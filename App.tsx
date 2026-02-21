import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import StoreListScreen from './src/presentation/screens/StoreListScreen';


export type RootStackParamList = {
  StoreList: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function App(): React.JSX.Element {
  return (
    
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="StoreList"
          screenOptions={{
            headerStyle: {backgroundColor: '#02A9AB'},
            headerTintColor: 'white',
            headerTitleStyle: {fontWeight: '700', fontSize: 25},
            headerShadowVisible: false,
          }}>
          <Stack.Screen
            name="StoreList"
            component={StoreListScreen}
            options={{
              title: 'Cirkula',
              headerTitleAlign: 'center',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
