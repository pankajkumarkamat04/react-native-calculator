import { View, Text } from 'react-native'
import React, { useState } from 'react'
import DisplayArea from '../components/DisplayArea'
import InputArea from '../components/InputArea'
import Container from '../components/Container'


export default function Home({ navigation }: any) {
    const [value, setValue] = useState<any>(0)
    return (
        <Container>
            <DisplayArea value={value} navigation={navigation} />
            <InputArea setValue={setValue} value={value} />
        </Container>
    )
}