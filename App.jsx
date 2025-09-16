import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import HomeScreen from '../Newproject/screens/screen/HomeScreen'
import Cart from '.screen/Cart'

const App = () => {
  return (
    <View> 
      <HomeScreen/>
      <Cart/>
      </View>
  )
}

export default App

const styles = StyleSheet.create({
})