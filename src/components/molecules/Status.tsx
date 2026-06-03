import imagePath from '@/src/constants/imagePath'
import AntDesign from '@expo/vector-icons/AntDesign'
import React from 'react'
import { FlatList, StyleSheet, Text, View } from 'react-native'
import { moderateScale, scale, verticalScale } from 'react-native-size-matters'
import MessageCard from './MessageCard'

const Status = () => {
    const data = [
        {
            name:'Noor-Ul-Ain',
            image:imagePath.dp,
            message:'10  mintues age',
        },
        {
         name:'Aimna',
            image:imagePath.dp2,
            message:'20 mintues ago',
    },
     {
         name:'Aleesha',
            image:imagePath.dp3,
            message:'Yesterday, 2:30 pm',
    },
     {
         name:'Rameen',
            image:imagePath.dp4,
            message:'20 mintues ago',
    },
    {
        name:'Areej',
        image:imagePath.dp2,
        message:'Today, 10:00 am',
    },
    {
        name:'Areesha',
        image:imagePath.dp,
        message:'Yesterday, 10:00 pm',
    },
    {
        name:'Raiena',
        image:imagePath.dp4,
        message:'Yesterday, 7:00 pm',
    },
    {
        name:'Rabail',
        image:imagePath.dp3,
        message:'Yesterday, 2:00 pm',
    }
    ]
    return (
        <View style={{ backgroundColor: 'white', flex: 1, gap:verticalScale(15), }}>
          <MessageCard name={'My Status'} 
                image={imagePath.dp3} message={'Tap to add status Update'}
                logocomponent={<View style={styles.round}>
                  <AntDesign name="plus" style={styles.vector_style} />
                </View>}/>
                <Text style={{paddingHorizontal:scale(20),color:'#5a5f61ff'}}>Recent Updates</Text>
        <FlatList data={data} renderItem={({item})=>
            {
                return <MessageCard name={item?.name} 
                image={item?.image} message={item?.message}
                Imagestyle={{borderWidth: 3, borderColor: 'green'}}/>
            }
        } />
        </View>
    )
}
const styles = StyleSheet.create({
 round:
 {
   height:moderateScale(22),
   width:moderateScale(22),
   borderRadius:moderateScale(22),
   backgroundColor:'#0CCC83',
   position:'absolute',
   bottom:moderateScale(-5),
   right:moderateScale(-5),
   borderWidth:3,
   borderColor:'black',
 },
 vector_style:
 {
   fontSize:moderateScale(17),
   color:'black',
   justifyContent:'center',
   alignItems:'center',
 },
})
export default Status;