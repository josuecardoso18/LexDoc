import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Splash from '../screens/Splash';
import Login from '../screens/Login';
import Home from '../screens/Home';
import Cadastro from '../screens/Cadastro';
import Clientes from '../screens/Clientes';
import FormularioCliente from '../screens/FormularioCliente';
import EmitirProcuracao from '../screens/EmitirProcuracao';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Splash" component={Splash} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Cadastro" component={Cadastro} />
        <Stack.Screen name="Clientes" component={Clientes} />
        <Stack.Screen name="FormularioCliente" component={FormularioCliente} />
        <Stack.Screen name="EmitirProcuracao" component={EmitirProcuracao} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}