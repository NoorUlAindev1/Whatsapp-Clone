import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
import CallPick from '../atoms/CallPick';
import CallStatus from '../atoms/CallStatus';
import MessageStatus from '../atoms/MessageStatus';
const MessageCard = ({name,image,message,time,messageCount,status,Imagestyle,logocomponent,callstatus,calltype}:any) => {
  return (
                <TouchableOpacity style={styles.button}>
                    <View style={styles.leftConatiner}>
                        <View>
                        <Image source={image} style={[styles.image,Imagestyle]} />
                        {logocomponent}
                        </View>
                        <View style={styles.text_conatiner}>
                            <Text style={styles.name}>{name}</Text>
                        <View style={{flexDirection:'row'}}>
                          { status&& <MessageStatus status={status}/>}
                         { callstatus && <CallStatus callstatus={callstatus}/>}
                            <Text style={styles.message}>{message}</Text>
                        </View>
                        </View>
                    </View>
                    <View style={styles.rightConatiner}>
                        <CallPick calltype={calltype}/>
                        { time &&   <Text style={styles.time}>{time}</Text>}
                        { !!messageCount &&(
                        <View style={styles.messaecountConatiner}>
                        <Text style={styles.messagecount}>{messageCount}</Text>
                         </View>
                        )
                        }
                    </View>
                </TouchableOpacity>
        )
    
  
}
const styles = StyleSheet.create({
    button: {
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between',
        paddingHorizontal:scale(10),
        paddingVertical:verticalScale(10),
    
    },
    image: {
        height: moderateScale(53),
        width: moderateScale(53),
        borderRadius: moderateScale(53),
    },
    text_conatiner: {},
    name: {
        fontSize:moderateScale(14),
        fontWeight:'bold',
        color:'black',
    },
    message: {
        fontSize:moderateScale(13),
        fontWeight:'bold',
        color:'#889095',
        marginTop:verticalScale(4),
    },
    messagecount: {
        fontSize:moderateScale(13),
        fontWeight:'bold',
        color:'white',
    },
    messaecountConatiner:{
        borderRadius:moderateScale(22),
        height:moderateScale(22),
        width:moderateScale(22),
        backgroundColor:'#036A01',
        alignItems:'center',
        justifyContent:'center',
    },
    time: {
    fontSize:moderateScale(12),
    fontWeight:'bold',
    color:'#026500',
    },
    leftConatiner: {
    flexDirection:'row',
    alignItems:'center',
    gap:scale(10),
    },
    rightConatiner: {
     alignItems:'center',
     gap:verticalScale(7),
    
    },
})
export default MessageCard;