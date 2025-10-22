import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import WinterScreen from '../screens/WinterScreen';
import SummerScreen from '../screens/SummerScreen';
import PerfumeScreen from '../screens/PerfumeScreen';
import SaleScreen from '../screens/SaleScreen';





const Stack = createNativeStackNavigator();
// returns an object that contains two components
export default function StackNavigator() {
  return (
    <Stack.Navigator>
      {/* initial root */}
      <Stack.Screen name="Home" component={HomeScreen} /> 
      <Stack.Screen name="Winter" component={WinterScreen} />
      <Stack.Screen name="Summer" component={SummerScreen} />
      <Stack.Screen name="Perfumes" component={PerfumeScreen} />
      <Stack.Screen name="Sale" component={SaleScreen} />
    </Stack.Navigator>
  );
}
