import Buttoncomp from '@/src/components/atoms/Buttoncomp';
import OTPInput from "@codsod/react-native-otp-input";
import AntDesign from '@expo/vector-icons/AntDesign';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
const verify_otp = () => {
  const[otp,setOtp]=useState("")
  const onClick = () =>
  {
    router.push('/(auth)/login')
  }
  const showOtp = () =>
  {
    router.push('/(main)')
    console.log(otp)
  }
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <AntDesign name="arrowleft" size={30} color="black" onPress={onClick} />
        <Text style={styles.otp_text} >Enter OTP Code</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.code_text}>Code has been send to +92 03******44</Text>
        <OTPInput inputStyle={styles.otp}
        onOtpComplete={(txt : string)=>setOtp(txt)}
         length={4}/>
        <Text style={styles.code_text}>Resend Code in 56 s</Text>
      </View>
      <View style={styles.footer}>
        <Buttoncomp title={'Verify'} style={styles.verify_button} onPress={showOtp}/>
      </View>
    </SafeAreaView>
  )
}
const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'space-between',
    padding:moderateScale(20),
    paddingTop:verticalScale(10),
  },
  header:{
    flexDirection:'row',
    alignItems:'center',

  },
  body:{
    alignItems:'center',
    justifyContent:'center',
    gap:verticalScale(30),
  },
  otp_text:
  {
    fontSize:moderateScale(24),
    paddingHorizontal:scale(10),
    fontWeight:'bold',

  },
  code_text:
  {
    fontSize:moderateScale(15),
    color:'black',
  },
  footer:{},
  verify_button:
  {
    backgroundColor:'black',
    borderRadius:10,
  },
  otp:
  {
    height:moderateScale(60),
    width:moderateScale(70),
    borderRadius:moderateScale(20),
    paddingHorizontal:scale(7),
  }
})
export default verify_otp;