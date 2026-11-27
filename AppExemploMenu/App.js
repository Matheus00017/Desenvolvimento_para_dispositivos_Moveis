import * as React from 'react';
import { Text, View } from 'react-native';
import { useNavigation, NavigationContainer } from '@react-navigation/native';
import { Button } from '@react-navigation/elements';
import { createDrawerNavigator } from '@react-navigation/drawer';
import ImcScreen from './Components/Calculadora_IMC';
import EstacionamentoScreen from './Components/Estacionamento';

function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 5 }}>
      <Text>Home Screen</Text>

      <Button onPress={() => navigation.navigate('Profile')}>
        Ir para Profile
      </Button>

      <Button onPress={() => navigation.navigate('IMC')}>
        Ir para IMC
      </Button>

      <Button onPress={() => navigation.navigate('Estacionamento')}>
        Ir para Estacionamento
      </Button>

      <Button onPress={() => navigation.navigate('Sobre')}>
        Ir para Sobre
      </Button>
    </View>
  );
}

function ProfileScreen() {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Profile Screen</Text>
      <Button onPress={() => navigation.navigate('Home')}>Ir para a Home</Button>
    </View>
  );
}

function SobreScreen() {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 5 }}>
      <Text>Sobre Screen</Text>
      <Button onPress={() => navigation.navigate('Home')}>Ir para a Home</Button>
    </View>
  );
}

const Drawer = createDrawerNavigator();

function MyDrawer() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="Profile" component={ProfileScreen} />
      <Drawer.Screen name="IMC" component={ImcScreen} />
      <Drawer.Screen name="Estacionamento" component={EstacionamentoScreen} />
      <Drawer.Screen name="Sobre" component={SobreScreen} />
    </Drawer.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <MyDrawer />
    </NavigationContainer>
  );
}