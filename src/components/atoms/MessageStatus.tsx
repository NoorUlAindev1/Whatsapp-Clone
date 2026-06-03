import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import React from 'react';
import { View } from 'react-native';

const MessageStatus = ({ status }: any) => {
  if (!status) {
    return null; 
  }

  let iconName = 'check';
  let color = '#666';

  if (status === 'delivered') {
    iconName = 'check-all';
  } else if (status === 'read') {
    iconName = 'check-all';
    color = '#34B7F1'; // WhatsApp blue
  }

  return (
    <View>
      <MaterialCommunityIcons name={iconName} size={24} color={color} />
    </View>
  );
};

export default MessageStatus;
