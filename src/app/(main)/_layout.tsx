import { Stack } from 'expo-router';
import React from 'react';

const main_layout = () => {
  return (
    <Stack screenOptions={{headerShown:false}}>
      <Stack.Screen name='index'/>
    </Stack>
  )
}

export default main_layout;