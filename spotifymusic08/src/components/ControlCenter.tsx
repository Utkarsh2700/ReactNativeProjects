import React from 'react';
import {View, Text, StyleSheet, Pressable} from 'react-native';
import TrackPlayer, {State, usePlaybackState} from 'react-native-track-player';

import Icon from 'react-native-vector-icons/MaterialIcons';
import {playbackService} from '../../musicPlayerServices';

const ControlCenter = () => {
  const playBackState = usePlaybackState();
  console.log(playBackState);

  // next button
  const skipToNext = async () => {
    await TrackPlayer.skipToNext();
  };
  // previous button
  const skipToPrevious = async () => {
    await TrackPlayer.skipToPrevious();
  };
  const togglePlayback = async (playback: State | undefined) => {
    const currentTrack = await TrackPlayer.getActiveTrackIndex();

    if (currentTrack !== undefined && playBackState !== undefined) {
      if (playback === State.Paused || playback === State.Ready) {
        await TrackPlayer.play();
      }
    } else {
      await TrackPlayer.pause();
    }
  };
  return (
    <View style={styles.container}>
      <Pressable onPress={skipToPrevious}>
        <Icon style={styles.icon} name="skip-previous" size={40} />
      </Pressable>
      <Pressable onPress={() => togglePlayback(playBackState.state)}>
        <Icon
          style={styles.icon}
          name={playBackState.state === State.Playing ? 'pause' : 'play-arrow'}
          size={75}
        />
      </Pressable>
      <Pressable onPress={skipToNext}>
        <Icon style={styles.icon} name="skip-next" size={40} />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 56,

    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    color: '#FFFFFF',
  },
  playButton: {
    marginHorizontal: 24,
  },
});

export default ControlCenter;

// import React from 'react';
// import {View, StyleSheet, Pressable} from 'react-native';
// import TrackPlayer, {State, usePlaybackState} from 'react-native-track-player';
// import Icon from 'react-native-vector-icons/MaterialIcons';

// const ControlCenter = () => {
//   const playbackState = usePlaybackState(); // No destructuring, just capture the state directly.

//   const skipToNext = async () => {
//     await TrackPlayer.skipToNext();
//   };

//   const skipToPrevious = async () => {
//     await TrackPlayer.skipToPrevious();
//   };

//   const togglePlayback = async (playbackState: State | undefined) => {
//     const currentTrack = await TrackPlayer.getActiveTrackIndex();

//     if (currentTrack !== undefined && playbackState !== undefined) {
//       if (playbackState === State.Paused || playbackState === State.Ready) {
//         await TrackPlayer.play();
//       } else if (playbackState === State.Playing) {
//         await TrackPlayer.pause();
//       }
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Pressable onPress={skipToPrevious}>
//         <Icon style={styles.icon} name="skip-previous" size={40} />
//       </Pressable>
//       <Pressable onPress={() => togglePlayback(playbackState.state)}>
//         <Icon
//           style={styles.icon}
//           name={playbackState.state === State.Playing ? 'pause' : 'play-arrow'}
//           size={75}
//         />
//       </Pressable>
//       <Pressable onPress={skipToNext}>
//         <Icon style={styles.icon} name="skip-next" size={40} />
//       </Pressable>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     marginBottom: 56,
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   icon: {
//     color: '#FFFFFF',
//   },
//   playButton: {
//     marginHorizontal: 24,
//   },
// });

// export default ControlCenter;
