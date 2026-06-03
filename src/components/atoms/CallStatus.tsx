import Feather from '@expo/vector-icons/Feather';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { scale } from 'react-native-size-matters';

const CallStatus = ({callstatus}:any) => {
    if (!callstatus) {
    return null; 
  }

    let iconName="arrow-up-left"
    let color="black";
    if (callstatus === "received"){
        iconName="arrow-up-right";
        color="green";
    }
    else if(callstatus === "notreceived")
    {
        iconName="arrow-down-left";
        color='red'
    }

    
  return (
    <View>
     <Feather name={iconName} size={24} color={color} style={styles.box} />
    </View>
  )
}
const styles = StyleSheet.create({
box:
{
    paddingRight:scale(5),
    alignSelf:'center',
}
})
export default CallStatus;