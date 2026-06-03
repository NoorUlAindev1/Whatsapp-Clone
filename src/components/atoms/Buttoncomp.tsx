import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';

const Buttoncomp = ({title,onPress,style}:any) => {
  return (
    <TouchableOpacity style={[styles.button_conatiner,style]} onPress={onPress}>
      <Text style={styles.button_text}>{title}</Text>
    </TouchableOpacity>
  )
}
const styles = StyleSheet.create({
button_conatiner:{
  backgroundColor:'#00A884',
  paddingVertical:verticalScale(10),
  paddingHorizontal:scale(10),
  borderRadius:moderateScale(4),
  width:'100%',
},
button_text:
{
  color:'white',
  fontSize:moderateScale(14),
  textAlign:'center',
}
})
export default Buttoncomp;