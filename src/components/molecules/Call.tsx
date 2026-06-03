import imagePath from '@/src/constants/imagePath'
import React from 'react'
import { FlatList, View } from 'react-native'
import MessageCard from './MessageCard'

const Call = () => {
    const data = [
        {
            name:'Noor-Ul-Ain',
            image:imagePath.dp,
            message:'today,2:00 pm',
            callstatus:'received',
            calltype:'voicecall',
        },
        {
         name:'Aimna',
            image:imagePath.dp2,
            message:'26 June, 11:04 pm',
            callstatus:'notreceived',
            calltype:'videocall',
    },
     {
         name:'Aleesha',
            image:imagePath.dp3,
            message:'26 June, 11:03 pm',
            callstatus:'notreceived',
            calltype:'voicecall',
    },
     {
         name:'Rameen',
            image:imagePath.dp4,
            message:'27 June, 11:02 pm',
            callstatus:'received',
            calltype:'videocall',
    },
    {
        name:'Areej',
        image:imagePath.dp2,
        message:'28 June, 10:03 pm',
        callstatus:'received',
        calltype:'voicecall',

    },
    {
        name:'Areesha',
        image:imagePath.dp,
        message:'21 June, 11:03 pm',
       callstatus:'notreceived',
       calltype:'voicecall',
    },
    {
        name:'Raiena',
        image:imagePath.dp4,
        message:'20 June, 11:03 pm',
        callstatus:'received',
        calltype:'voicecall',
    },
    {
        name:'Rabail',
        image:imagePath.dp3,
        message:'19 June, 11:03 pm',
        callstatus:'notreceived',
        calltype:'videocall',
    }
    ]
    return (
        <View style={{ backgroundColor: 'white', flex: 1 }}>
        <FlatList data={data} renderItem={({item})=>
            {
                return <MessageCard name={item?.name} 
                image={item?.image} message={item?.message}
                calltype={item?.calltype} 
                callstatus={item?.callstatus}/>
            }
        } />
        </View>
    )
}

export default Call;