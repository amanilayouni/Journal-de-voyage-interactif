import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import CameraScreen from '../screens/CameraScreen';
import MapScreen from '../screens/MapScreen';
import CalendarScreen from '../screens/CalendarScreen';
import PhotosScreen from '../screens/PhotosScreen';
import PhotoDetailScreen from '../screens/PhotoDetailScreen';
import ProfileScreen from '../screens/ProfileScreen';
import CustomDrawer from '../components/CustomDrawer';

const palette = {
  bleuProfond: '#243874',
  vertSauge: '#5B9B8B',
  texte: '#2F2A24',
  texteDoux: '#7A6E63',
};

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TabsWithDrawerWrapper({ navigation }) {
  const [drawerVisible, setDrawerVisible] = useState(false);

  return (
    <>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => setDrawerVisible(true)}
              style={{ marginLeft: 14 }}
            >
              <Ionicons name="menu" size={26} color={palette.texte} />
            </TouchableOpacity>
          ),
          tabBarActiveTintColor: palette.bleuProfond,
          tabBarInactiveTintColor: palette.texteDoux,
          headerTitleStyle: { fontWeight: '700' },
          tabBarIcon: ({ color, size }) => {
            const icons = {
              CameraTab: 'camera',
              MapTab: 'map',
              CalendarTab: 'calendar',
              PhotosTab: 'images',
              ProfileTab: 'person',
            };
            return <Ionicons name={icons[route.name]} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen
          name="CameraTab"
          component={CameraScreen}
          options={{ title: 'Caméra', tabBarLabel: 'Caméra' }}
        />
        <Tab.Screen
          name="MapTab"
          component={MapScreen}
          options={{ title: 'Carte', tabBarLabel: 'Carte' }}
        />
        <Tab.Screen
          name="CalendarTab"
          component={CalendarScreen}
          options={{ title: 'Calendrier', tabBarLabel: 'Calendrier' }}
        />
        <Tab.Screen
          name="PhotosTab"
          component={PhotosScreen}
          options={{ title: 'Photos', tabBarLabel: 'Photos' }}
        />
        <Tab.Screen
          name="ProfileTab"
          component={ProfileScreen}
          options={{ title: 'Profil', tabBarLabel: 'Profil' }}
        />
      </Tab.Navigator>

      <CustomDrawer
        visible={drawerVisible}
        onClose={() => setDrawerVisible(false)}
        navigation={navigation}
      />
    </>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="JournalTabs"
        component={TabsWithDrawerWrapper}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="PhotoDetail"
        component={PhotoDetailScreen}
        options={{ title: 'Détail photo' }}
      />
    </Stack.Navigator>
  );
}