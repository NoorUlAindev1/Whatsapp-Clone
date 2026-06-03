import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react';
import { View } from 'react-native';
const CallPick = ({calltype}:any) => {
    if (!calltype) {
    return null; 
  }

  let iconName="video-call";
    let color="black";
    if(calltype==='voicecall')
    {
        iconName='call';

    }
    else if(calltype==='videocall')
    {
       iconName='video-call';

    }

  return (
    <View>
    <MaterialIcons name={iconName} size={26} color="green" />
    </View>
  )
}

export default CallPick;