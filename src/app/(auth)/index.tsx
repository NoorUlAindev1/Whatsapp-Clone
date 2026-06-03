import imagePath from '@/src/constants/imagePath';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { moderateScale, verticalScale } from 'react-native-size-matters';
const Auth = () => {
  const[isLoading,setIsloading]=useState(false);
  useEffect(()=>
  {
   const timeout = setTimeout(()=>{
      setIsloading(true)
      setTimeout(()=>{
        router.push('/(auth)/terms_agree')
      },3000)
    },2000)
    // return ()=>
    // {
    //   clearTimeout(timeout)
    // }
  })
  return (
    <SafeAreaView style={styles.container} >
      <View style={styles.header}></View>
      <View style={styles.body}>
        <Image source={imagePath.logo} style={styles.image_style}/>
        <Text style={styles.whatsapp_text}>WhatsApp</Text>
      </View>
      <View style={styles.footer}>
         <>
         {
          isLoading ? <>
          <ActivityIndicator size={moderateScale(50)} color={'#0CCC83'} />
           <Text style={styles.loading_text}>Loading</Text>
          </> : <>
        <Text style={styles.From_text}>from</Text>
         <Text style={styles.Facebook_text}>Facebook</Text>
         </>
         }
         </>
      </View>
    </SafeAreaView>
  )
}
const styles = StyleSheet.create({
  container:{
    flex:1,
    alignItems:'center',
    justifyContent:'space-between',
    paddingVertical:verticalScale(50),
  },
  header:{ 
  },
  body:{ 
    alignItems:'center',
    gap:verticalScale(10),
  },
  image_style:
  {
    height:moderateScale(60),
    width:moderateScale(60),
    borderRadius:moderateScale(10),

  },
  whatsapp_text:
  {
     fontSize:moderateScale(35),
     color:'black',
     fontWeight:'bold',
  },
  footer:{
    alignItems:'center',
    height:verticalScale(80),
    justifyContent:'flex-end',
  },
  From_text:
  {
    fontSize:moderateScale(12),
    color:'#867373'

  },
  Facebook_text:{
    fontSize:moderateScale(15),
    color:'black',
    letterSpacing:1,
    textTransform:'uppercase',
  },
  loading_text:
  {
    color:'#00A884',
    fontSize:moderateScale(24),
    marginTop:verticalScale(15),
    fontWeight:'bold',
  },
})

export default Auth;
