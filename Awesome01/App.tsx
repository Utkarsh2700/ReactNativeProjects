import React from 'react';
import {
  View, //similar to div in web not exctly 100% div
  Text, //it is similar to p tag
  SafeAreaView,
  Image,
  TextInput, //to avoid notches
} from 'react-native';

function App() {
  return (
    // <SafeAreaView>
    <View>
      <Text>Hello World !</Text>
      <Text>Hello World !</Text>
      <Text>Hello World !</Text>
      <Text>Hello World !</Text>
      <View>
        <Image
          // source={{uri: './images/WhatsAppImage.jpeg'}}
          source={{uri: 'https://reactnative.dev/docs/assets/p_cat2.png'}}
          style={{height: 250, width: 250}}
        />
        <Text>What's your Hobby</Text>
        <TextInput
          style={{
            borderColor: 'black',
            borderWidth: 1,
            height: 40,
            paddingHorizontal: 2,
            padding: 2,
            margin: 4,
          }}
          defaultValue="tell us about your hobby"
        />
      </View>
    </View>
    // </SafeAreaView>
  );
}

export default App;
