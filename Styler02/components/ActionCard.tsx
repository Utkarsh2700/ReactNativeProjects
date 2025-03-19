import {
  StyleSheet,
  Text,
  View,
  Linking,
  Image,
  TouchableOpacity,
} from 'react-native';
import React from 'react';

export default function ActionCard() {
  function openWebsite(websiteLink: string) {
    Linking.openURL(websiteLink);
  }
  return (
    <View>
      <Text style={styles.headingText}>Blog Card</Text>
      <View style={styles.outerContainer}>
        <View style={[styles.card, styles.elevatedCard]}>
          <View style={styles.headingContainer}>
            <Text style={styles.headerText}>
              What's new in Javascript 23 - ES14
            </Text>
          </View>
          <Image
            source={{
              uri: 'https://images.pexels.com/photos/1261427/pexels-photo-1261427.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
            }}
            resizeMode="center"
            fadeDuration={300}
            style={styles.cardImage}
          />
          <View style={styles.bodyContainer}>
            <Text numberOfLines={3}>
              Top-level Await: Simplifies asynchronous coding without the need
              for an async function wrapper Pipeline Operator: Streamlines
              chaining commands for readability Records and Tuples: Introduces
              immutable data structures New methods on Array.prototype and
              TypedArray.prototype: Includes toSorted, toReversed, with,
              findLast, and findLastIndex
            </Text>
          </View>
          <View style={styles.footerContainer}>
            <TouchableOpacity
              onPress={() => {
                openWebsite(
                  'https://dev.to/azeem_shafeeq/javascript-latest-version-whats-new-532m',
                );
              }}>
              <Text style={styles.blogLink}>Read More</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                openWebsite('https://www.instagram.com/utkarsh_sharma_2718/');
              }}>
              <Text style={styles.socialLink}>Follow me</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headingText: {
    fontSize: 24,
    fontWeight: 'bold',
    paddingHorizontal: 8,
  },
  card: {
    width: 350,
    height: 360,
    borderRadius: 6,
    marginVertical: 12,
    marginHorizontal: 16,
  },
  elevatedCard: {
    backgroundColor: '#DDBEA8',
    elevation: 3,
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowColor: '#DC493A',
    shadowOpacity: 0.4,
    shadowRadius: 5,
  },
  headingContainer: {
    height: 40,
    flexDirection: 'row',
    justifyContent: 'center',
    alignContent: 'center',
  },
  headerText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
  cardImage: {
    height: 190,
  },
  bodyContainer: {
    padding: 10,
  },
  footerContainer: {
    padding: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  blogLink: {
    fontSize: 16,
    color: '#368F8B',
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 6,
    elevation: 5,
    borderRadius: 8,
  },
  socialLink: {
    fontSize: 16,
    color: '#368F8B',
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 6,
    elevation: 5,
    borderRadius: 8,
  },
});
