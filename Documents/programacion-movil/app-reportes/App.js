import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import FeedScreen from './src/screens/FeedScreen';
import NewReportScreen from './src/screens/NewReportScreen';

const Stack = createStackNavigator();

export default function App() {
  const [reports, setReports] = useState([]);

  const addReport = (newReport) => {
    setReports((prevReports) => [newReport, ...prevReports]);
  };

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Feed">
          {(props) => <FeedScreen {...props} reports={reports} />}
        </Stack.Screen>
        <Stack.Screen name="Nuevo Reporte">
          {(props) => <NewReportScreen {...props} addReport={addReport} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
