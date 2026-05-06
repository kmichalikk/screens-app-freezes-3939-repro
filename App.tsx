import { useLayoutEffect } from 'react';
import { Button, ScrollView, Text, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const MainScreen = ({ navigation }) => (
  <Button
    title="Navigate to Form screen"
    onPress={() => navigation.navigate('Form')}
  />
);

const ScrollInnerScreen = () => (
  <ScrollView>
    {Array.from({ length: 50 }, (_, i) => (
      <Text key={i}>{i}</Text>
    ))}
  </ScrollView>
);

const nestedStack = createNativeStackNavigator();

const ScrollScreen = () => (
  <nestedStack.Navigator>
    <nestedStack.Screen name="ScrollContent" component={ScrollInnerScreen} />
  </nestedStack.Navigator>
);

const bottomTabs = createBottomTabNavigator();

const BottomTabsScreen = () => (
  <bottomTabs.Navigator initialRouteName="TabA">
    <bottomTabs.Screen name="TabA" component={MainScreen} />
    <bottomTabs.Screen name="TabB" component={ScrollScreen} />
  </bottomTabs.Navigator>
);

const DetailOverviewScreen = ({ navigation }) => {
  // Does not reproduce if I remove this
  useLayoutEffect(() => {
    navigation.setOptions({ headerLeft: () => <TouchableOpacity /> });
  }, [navigation]);

  return <Button title="Go back" onPress={() => navigation.goBack()} />;
};

const detailStack = createNativeStackNavigator();

const DetailScreen = () => (
  <detailStack.Navigator>
    <detailStack.Screen
      name="DetailOverview"
      component={DetailOverviewScreen}
    />
  </detailStack.Navigator>
);

const FormScreen = ({ navigation }) => (
  <Button
    title="Navigate to Detail screen"
    onPress={() => navigation.replace('Detail')}
  />
);

const rootStack = createNativeStackNavigator();

const App = () => (
  <NavigationContainer>
    <rootStack.Navigator>
      <rootStack.Screen name="Main" component={BottomTabsScreen} />
      <rootStack.Screen name="Detail" component={DetailScreen} />
      <rootStack.Screen name="Form" component={FormScreen} />
    </rootStack.Navigator>
  </NavigationContainer>
);

export default App;
