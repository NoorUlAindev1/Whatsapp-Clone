import Call from '@/src/components/molecules/Call';
import Chat from '@/src/components/molecules/Chat';
import Status from '@/src/components/molecules/Status';
import AntDesign from '@expo/vector-icons/AntDesign';
import Entypo from '@expo/vector-icons/Entypo';
import React, { useState } from 'react';
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
const index = () => {
  const [showpage, setshowpage] = useState("Chat")

  const ActiveIndex = () => {
    switch (showpage) {
      case "Chat":
        return <Chat />

      case "Status":
        return <Status />

      case "Call":
        return <Call />

      default:
        return <Chat />
    }
  };
    const Headers = () =>
  {
    return(
      <View style={styles. tophederstyle}>
        <View>
          <Text style={styles.topheadertext}>Whatspp</Text>
        </View>
        <View style={styles.headericonstyle}>
          <AntDesign name="search1" style={styles.iconstyles1} />
          <Entypo name="dots-three-vertical" style={styles.iconstyles1} />
        </View>
      </View>
    )
  }
  return (
    <SafeAreaView style={styles.container} >
     <StatusBar backgroundColor="#008069" barStyle="light-content" />
      <Headers />
      <View style={styles.topView_container}>
        {
          ["Chats", "Status", "Call"].map((item, index) => {
            return <TouchableOpacity key={index}
              onPress={() => setshowpage(item)} 
              style={[styles.topbarbutton, 
              item == showpage && { borderBottomColor: 'white' }]}
            >
              <Text style={styles.bartextColor}>{item}</Text>
            </TouchableOpacity>
          })}
      </View>
      {ActiveIndex()}
    </SafeAreaView>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:'#008069',
  },
  topView_container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: scale(30),
    gap: scale(10),
    backgroundColor: '#008069',
  },
  topbarbutton: {
    backgroundColor: '#008069',
    flex: 1,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: '#008069',
    paddingBottom:verticalScale(10),
  },
  bartextColor: {
    fontSize: moderateScale(14),
    fontWeight: 'bold',
    color: 'white'
  },
  tophederstyle:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    paddingHorizontal:scale(20),
    marginBottom:verticalScale(20),
    paddingTop:verticalScale(20),
  },
  topheadertext:{
    color:'white',
    fontWeight:'bold',
    fontSize:moderateScale(20),
  },
  headericonstyle:{
    flexDirection:'row',
    gap:scale(20),
  },
  iconstyles1:{
    fontSize:moderateScale(24),
    color:'white',
  },
    iconstyles2:{
    fontSize:moderateScale(30),
    color:'white',
  },
})

export default index;