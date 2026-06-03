import Buttoncomp from '@/src/components/atoms/Buttoncomp';
import AntDesign from '@expo/vector-icons/AntDesign';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import CountryPicker from 'react-native-country-picker-modal';
import Modal from 'react-native-modal';
import { SafeAreaView } from 'react-native-safe-area-context';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
const login = () => {
  const [loading,setisLoading]=useState(false);
  const[visible,setisVisible]=useState(false);
  const[countryname,setcountryname]=useState('Pakistan')
  const[countrycode,setcountrycode]=useState('+92')
  const onShow = ()=>
  {
    setisLoading(true)

    setTimeout(() => {
      setisLoading(false)
      router.push('/(auth)/verifyotp');
    }, 4000);
  }
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.heading}>
          <Text style={styles.heading_text1}>Enter your phone number</Text>
          <Text style={styles.heading_text2}>WhatsApp will need to verify your phone number. 
            <Text style={styles.heading_text2_color} >What’my number?</Text></Text>
        </View>
        <View style={styles.input_main}>
          <TouchableOpacity style={ styles.dropdown_conatiner} onPress={()=>setisVisible(true)}>
            <View></View>
            <Text style={styles.input_text}>{countryname}</Text>
            <AntDesign name="caretdown" size={14} color="black" style={{paddingHorizontal:scale(9)}} />
          </TouchableOpacity>
          <View style={styles.horizontalline} />
          <View style={styles.inputContainer}>
            <View style={{gap:verticalScale(10)}}>
               <Text style={[styles.country_code_text]} >{countrycode}</Text>
              <View style={styles.horizontalline} />
            </View>
          <View style={{ marginBottom:verticalScale(6), flex:1}}>
            <TextInput placeholder='Enter your Number' 
            style={styles.number_text}
            keyboardType="phone-pad"
            />
            <View style={styles.horizontalline} />
          </View>
          </View>
        </View>
      </View>
      <View style={styles.footer}>
        <Buttoncomp title={'NEXT'} style={styles.button_style} onPress={onShow}/>
      </View>
      {
        visible && <CountryPicker visible={visible} 
        withFilter
        onClose={()=>{setisVisible(false)}} onSelect={(e:any)=>{
          setcountrycode("+" +e.callingCode[0]+" ")
          setcountryname(e.name)
        }}/>
      }
      {
        loading && <View>
          <Modal isVisible={loading} style={styles.modal_style}>
            <View style={styles.modal_view_style}>
            <ActivityIndicator size={80} style={styles.activity} color={'#00F2AA'}/>
        </View>
        </Modal>
      </View>
      }
    </SafeAreaView>
  )
}
const styles = StyleSheet.create({
container:{
  flex:1,
  alignItems:'center',
  justifyContent:'space-between',
  paddingVertical:verticalScale(70),
  paddingHorizontal:scale(20),
},
header:{
  gap:verticalScale(50),
},
heading:{
  gap:verticalScale(35),
},
heading_text1:
{
  textAlign:'center',
  fontSize:moderateScale(20),
  color:'black',
  fontWeight:'600',
},
heading_text2:{
  textAlign:'center',
  fontSize:moderateScale(12),
  color:'black',
},
heading_text2_color:{ color:'#002AC0'},
input_main:{
  paddingHorizontal:scale(20),
}, 
inputContainer:
{
  paddingVertical:verticalScale(12),
  flexDirection:'row',
  alignItems:'center',
  gap:scale(20),

},
input_text:
{
  fontSize:moderateScale(14),
  color:'black',
},
horizontalline:
{
  width:'100%',
  height:moderateScale(1),
  backgroundColor:'#00A884',
},
dropdown_conatiner:
{
  flexDirection:'row',
  justifyContent:'space-between',
  alignItems:'center',
  paddingVertical:verticalScale(10),
  paddingHorizontal:scale(20),
},
countrycode:{
  marginBottom:verticalScale(2),

},
country_code_text:
{
  fontSize:moderateScale(16),
  fontWeight:'500',
  paddingVertical:verticalScale(0),
},
number_text:{
  fontSize:moderateScale(16),
},

footer:{},
button_style:{
 paddingVertical:verticalScale(6),
},
modal_style:
{
  alignItems:'center',
  justifyContent:'center',
},
modal_view_style:
{
  backgroundColor:'white',
  height:moderateScale(120),
  width:moderateScale(120),
  borderRadius:moderateScale(10),
},
activity:
{
  paddingVertical:verticalScale(15),
}
})

export default login;