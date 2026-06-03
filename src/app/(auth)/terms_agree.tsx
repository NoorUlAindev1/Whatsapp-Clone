import Buttoncomp from '@/src/components/atoms/Buttoncomp';
import imagePath from '@/src/constants/imagePath';
import { router } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
const terms_agree = () => {

const moveto = () =>
  {
    router.push('/(auth)/login');
  };
  return (
    <SafeAreaView style={styles.conatiner}>
      <View style={styles.header}>
        <Text style={styles.wecome_text} >Welcome to Whatsapp</Text>
        <Image source={imagePath.welcome} style={styles.image_style} resizeMode="contain"/>
        <Text style={styles.description_text}>Read our Privacy Policy. Tap<Text style={styles.color_text}> “Agree and continue”</Text> to 
         accept the <Text style={styles.color_text}> Teams of Service.</Text></Text>
         <View style={{marginTop:24,width:scale(300)}}>
         <Buttoncomp title={'AGREE AND CONTINUE'} onPress={moveto} />
         </View>
      </View>
      <View style={styles.footer}>
        <Text style={styles.from_text}>from</Text>
        <Text style={styles.facebook_text}>Facebook</Text>
      </View>
    </SafeAreaView>
  )
}
const styles = StyleSheet.create({
  conatiner:
  {
    flex:1,
    justifyContent:'space-between',
    alignItems:'center',
    paddingVertical:verticalScale(84),
    paddingHorizontal:scale(30),

  },
  header:{
    alignItems:'center',
  },
  wecome_text:
  {
     fontSize:moderateScale(30),
     color:'black',
     fontWeight:'bold',
  },
  image_style:{
    width:moderateScale(250),
    height:moderateScale(250),
    borderRadius:moderateScale(250),
    marginTop:verticalScale(38),
  },
  description_text:
  {
    textAlign:'center',
    marginTop:verticalScale(55),    
  },
  color_text:
  {
     color:'#0C42CC'
  },
  footer:{
    alignItems:'center',
  },
  from_text:
  { 
    fontSize:moderateScale(12),
    color:'#867373',
  },
  facebook_text:
  {
    fontSize:moderateScale(15),
    color:'black',
    textTransform:'uppercase',
    letterSpacing:1,
  },
})
export default terms_agree;