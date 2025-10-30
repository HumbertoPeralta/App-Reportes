import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import FeedScreen from './src/screens/FeedScreen';

const App = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <FeedScreen />
    </SafeAreaView>
  );
};

export default App;

