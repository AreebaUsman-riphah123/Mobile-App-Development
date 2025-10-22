// --------------------------- IMPORTS ---------------------------
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

// --------------------------- RESPONSIVE SETUP ---------------------------

// Get screen width & height
const { width, height } = Dimensions.get('window');

// Helper function for responsive font sizing
const scaleFont = (size) => Math.round((size * width) / 390); // 390 = base iPhone 12 width

// --------------------------- MAIN COMPONENT ---------------------------
export default function WinterScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* --------------------------- HEADER SECTION --------------------------- */}
      <Text style={styles.logo}>
        Winter <Text style={styles.logoAccent}>Collection</Text>
      </Text>

      <Text style={styles.subtitle}>Explore Our Cozy Winter Styles</Text>

      {/* --------------------------- PRET SECTION --------------------------- */}
      <Text style={styles.sectionTitle}>Winter Pret</Text>

      <View style={styles.grid}>
        <View style={styles.card}>
          <Image
            source={{
              uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcmRESJyMuWwgJhZ3cVKt-4t1a8_sUfI9-4A&s',
            }}
            style={styles.image}
          />
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Blue Wool Pret</Text>
          </TouchableOpacity>
          <Text style={styles.price}>5000 RS</Text>
        </View>

        <View style={styles.card}>
          <Image
            source={{
              uri: 'https://static-01.daraz.pk/p/bc981cd60b9c451e4b66563a53a89765.jpg',
            }}
            style={styles.image}
          />
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Stylish Coat Pret</Text>
          </TouchableOpacity>
          <Text style={styles.price}>6000 RS</Text>
        </View>
      </View>

      {/* --------------------------- UNSTITCHED SECTION --------------------------- */}
      <Text style={styles.sectionTitle}>Winter Unstitched</Text>

      <View style={styles.grid}>
        <View style={styles.card}>
          <Image
            source={{
              uri: 'https://faisalfabrics.pk/cdn/shop/files/42303044.jpg?v=1698236319',
            }}
            style={styles.image}
          />
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Linen Unstitched</Text>
          </TouchableOpacity>
          <Text style={styles.price}>4000 RS</Text>
        </View>

        <View style={styles.card}>
          <Image
            source={{
              uri: 'https://faisalfabrics.pk/cdn/shop/files/VF-2039.jpg?v=1730817882',
            }}
            style={styles.image}
          />
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Velvet Unstitched</Text>
          </TouchableOpacity>
          <Text style={styles.price}>5500 RS</Text>
        </View>
      </View>

      {/* --------------------------- FOOTER --------------------------- */}
      <Text style={styles.footer}>Stay Warm, Stay Stylish ❄️</Text>
    </ScrollView>
  );
}

// --------------------------- STYLESHEET ---------------------------
const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: height * 0.05,
    backgroundColor: '#f2f2f2',
  },

  logo: {
    fontSize: scaleFont(30),
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
  },

  logoAccent: {
    color: 'purple',
  },

  subtitle: {
    fontSize: scaleFont(16),
    color: '#555',
    marginVertical: height * 0.01,
    textAlign: 'center',
  },

  sectionTitle: {
    fontSize: scaleFont(28),
    fontWeight: 'bold',
    color: '#48034bff',
    marginTop: height * 0.03,
    marginBottom: height * 0.015,
    textAlign: 'center',
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    margin: width * 0.025,
    elevation: 3,
    width: width * 0.43, // 2 cards per row
    alignItems: 'center',
  },

  image: {
    width: '100%',
    height: width * 0.35,
    resizeMode: 'cover',
  },

  button: {
    backgroundColor: '#520154ff',
    paddingVertical: height * 0.01,
    paddingHorizontal: width * 0.04,
    borderRadius: 8,
    marginTop: height * 0.01,
  },

  buttonText: {
    color: '#fff',
    fontSize: scaleFont(14),
    fontWeight: 'bold',
    textAlign: 'center',
  },

  price: {
    fontSize: scaleFont(14),
    color: '#555',
    marginVertical: height * 0.008,
    textAlign: 'center',
  },

  footer: {
    marginTop: height * 0.04,
    fontSize: 15,
    color: '#710254ff',
    textAlign: 'center',
    fontWeight: '500',
    paddingBottom: height * 0.03,
  },
});
