import React, {useState} from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

function App(): React.JSX.Element {
  const [randomBgColor, setRandomBgColor] = useState('#ffffff');
  const [randomCircleColor, setRandomCirleColor] = useState('#ffffff');
  const [randomSquareColor, setRandomSquareColor] = useState('#ffffff');
  const [randomRectangleColor, setRandomRectangleColor] = useState('#ffffff');
  const [randomRectangleTwoColor, setRandomRectangleTwoColor] =
    useState('#ffffff');
  const generateColor = () => {
    const hexColorRange = 'ABCDEF0123456789';
    let generatedColor = '#';
    for (let i = 0; i < 6; i++) {
      const index = Math.floor(Math.random() * hexColorRange.length);
      generatedColor += hexColorRange.charAt(index);
    }
    console.log(generatedColor);

    // setRandomBgColor(generatedColor);
    return generatedColor;
  };

  const setBg = () => {
    setRandomBgColor(generateColor());
    setRandomCirleColor(generateColor());
    setRandomRectangleColor(generateColor());
    setRandomRectangleTwoColor(generateColor());
    setRandomSquareColor(generateColor());
  };

  return (
    <>
      <StatusBar backgroundColor={randomBgColor} />
      <View style={[styles.container, {backgroundColor: randomBgColor}]}>
        {/* <TouchableOpacity onPress={() => generateColor()}> */}
        <TouchableOpacity onPress={() => setBg()}>
          <View style={styles.actionBtn}>
            <Text style={styles.actionBtnTxt}>Press me</Text>
          </View>
        </TouchableOpacity>
        <View>
          <View
            style={[
              styles.circle,
              {backgroundColor: randomCircleColor},
            ]}></View>
          <View
            style={[
              styles.square,
              {backgroundColor: randomSquareColor},
            ]}></View>
          <View
            style={[
              styles.rectangle,
              {backgroundColor: randomRectangleColor},
            ]}></View>
          <View
            style={[
              styles.rectangleTwo,
              {backgroundColor: randomRectangleTwoColor},
            ]}></View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBtn: {
    borderRadius: 12,
    backgroundColor: '#6A1B4D',
    paddingVertical: 10,
    paddingHorizontal: 40,
  },
  actionBtnTxt: {
    fontSize: 24,
    color: 'white',
    textTransform: 'uppercase',
  },
  circle: {
    width: 80,
    height: 80,
    borderRadius: 80 / 2,
    marginVertical: 16,
    overflow: 'hidden',
    borderColor: 'black',
  },
  square: {
    width: 80,
    height: 80,
  },
  rectangle: {
    width: 80,
    height: 60,
  },
  rectangleTwo: {
    width: 60,
    height: 80,
  },
});

export default App;
