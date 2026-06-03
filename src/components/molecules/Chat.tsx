import imagePath from '@/src/constants/imagePath'
import React from 'react'
import { FlatList, View } from 'react-native'
import MessageCard from './MessageCard'

const Chat = () => {
    const data = [
        {
            name:'Noor-Ul-Ain',
            image:imagePath.dp,
            message:'Hello! I am Noor',
            time:'5:30 am',
            messageCount:4,
        },
        {
         name:'Aimna',
            image:imagePath.dp2,
            message:'how are you',
            time:'4:30 am',
            messageCount:0,
            status:'read',
    },
     {
         name:'Aleesha',
            image:imagePath.dp3,
            message:'Hy Whats up',
            time:'3:30 am',
            messageCount:4,
    },
     {
         name:'Rameen',
            image:imagePath.dp4,
            message:'Good Morning!',
            time:'6:30 am',
            messageCount:1,
    },
    {
        name:'Areej',
        image:imagePath.dp2,
        message:'how are you',
        time:'4:30 am',
        messageCount:0,
        status:'delivered',
    },
    {
        name:'Areesha',
        image:imagePath.dp,
        message:'how are you',
        time:'4:30 am',
        messageCount:6,
    },
    {
        name:'Raiena',
        image:imagePath.dp4,
        message:'how are you',
        time:'4:30 am',
        messageCount:0,
        status:'check',
    },
    {
        name:'Rabail',
        image:imagePath.dp3,
        message:'how are you',
        time:'4:30 am',
        messageCount:2,
    }
    ]
    return (
        <View style={{ backgroundColor: 'white', flex: 1 }}>
        <FlatList data={data} renderItem={({item})=>
            {
                return <MessageCard name={item?.name} 
                image={item?.image} message={item?.message}
                time={item?.time} messageCount={item?.messageCount} 
                status={item?.status}/>
            }
        } />
        </View>
    )
}

export default Chat