// --------------------------- IMPORTS ---------------------------

// Importing React to create components
import React from 'react';

// Importing components from React Native for UI design
import {
  View,              // Used as a container to arrange layout
  Text,              // Used to display text
  StyleSheet,        // Used for adding styles
  ScrollView,        // Makes the screen scrollable vertically
  Image,             // Used to show images
  TouchableOpacity,  // Used for making buttons clickable
  Dimensions,        // Used for getting screen width and height
} from 'react-native';

// --------------------------- RESPONSIVE SETUP ---------------------------

// Get the width of the device screen for responsive layout
const { width } = Dimensions.get('window');

// --------------------------- MAIN COMPONENT ---------------------------

// Main function (component) that displays the Summer Collection screen
export default function SummerScreen({ navigation }) {
  return (
    // ScrollView lets the user scroll through the content vertically
    <ScrollView contentContainerStyle={styles.container}>

      {/* --------------------------- HEADER SECTION --------------------------- */}
      {/* App title */}
      <Text style={styles.logo}>
        Summer <Text style={styles.logoAccent}>Collection</Text>
      </Text>

      {/* Subtitle under the main heading */}
      <Text style={styles.subtitle}>
        Bright, Breezy & Beautiful Styles ☀️
      </Text>

      {/* --------------------------- PRET SECTION --------------------------- */}
      {/* Section title */}
      <Text style={styles.sectionTitle}>Summer Pret</Text>

      {/* Grid layout for product cards */}
      <View style={styles.grid}>

        {/* ---- Product Card 1 ---- */}
        <View style={styles.card}>
          {/* Product image */}
          <Image
            source={{
              uri: 'https://saleemfabrics.pk/cdn/shop/files/70_a5a69790-68a7-4cbb-90b4-29c37969e632.jpg?v=1753180863',
            }}
            style={styles.image}
          />

          {/* Clickable button with product name */}
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Cotton Pret</Text>
          </TouchableOpacity>

          {/* Product price */}
          <Text style={styles.price}>4500 RS</Text>
        </View>

        {/* ---- Product Card 2 ---- */}
        <View style={styles.card}>
          <Image
            source={{
              uri: 'https://www.limelight.pk/cdn/shop/files/P8309SU-SML-374_1_2PieceLawnSuit-Embroidered_Pret.jpg?v=1754131742',
            }}
            style={styles.image}
          />
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Lawn Pret</Text>
          </TouchableOpacity>
          <Text style={styles.price}>5000 RS</Text>
        </View>
      </View>

      {/* --------------------------- UNSTITCHED SECTION --------------------------- */}
      <Text style={styles.sectionTitle}>Summer Unstitched</Text>

      {/* Grid layout for another set of products */}
      <View style={styles.grid}>

        {/* ---- Product Card 3 ---- */}
        <View style={styles.card}>
          <Image
            source={{
              uri: 'https://janan.com/cdn/shop/files/U3528-YELLOW.jpg?v=1747925086&width=1080',
            }}
            style={styles.image}
          />
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Unstitched</Text>
          </TouchableOpacity>
          <Text style={styles.price}>3500 RS</Text>
        </View>

        {/* ---- Product Card 4 ---- */}
        <View style={styles.card}>
          <Image
            source={{
              uri: 'https://rangrezofficial.com/cdn/shop/products/Carnelian-10-AzureEidCollection-HaniaAmir-LuxeHandEmbellished3pcs-FestiveCollection2023.jpg?v=1691511611',
            }}
            style={styles.image}
          />
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Unstitched</Text>
          </TouchableOpacity>
          <Text style={styles.price}>4000 RS</Text>
        </View>
      </View>

      {/* --------------------------- FOOTER --------------------------- */}
      {/* Footer text at the bottom */}
      <Text style={styles.footer}>Feel the Breeze, Embrace the Sun 🌼</Text>
    </ScrollView>
  );
}

// --------------------------- STYLESHEET ---------------------------

// Styling for all components
const styles = StyleSheet.create({
  // Main container style
  container: {
    alignItems: 'center',      // Centers all items horizontally
    paddingVertical: 40,       // Adds space from top and bottom
    backgroundColor: '#fff7e6',// Light cream background color
  },

  // Main heading (logo/title)
  logo: {
    fontSize: 30,              // Size of main text
    fontWeight: 'bold',        // Makes text bold
    color: '#000',             // Text color (black)
    textAlign: 'center',       // Centers text horizontally
  },

  // Colored part of the title (accent color)
  logoAccent: {
    color: '#ff7b00',          // Orange color for “Collection”
  },

  // Subtitle text
  subtitle: {
    fontSize: 18,
    color: '#555',
    marginVertical: 10,        // Adds space above and below
    textAlign: 'center',
  },

  // Section titles (like "Summer Pret", "Unstitched")
  sectionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ff9b00',
    marginTop: 20,
    marginBottom: 10,
    textAlign: 'center',
  },

  // Grid layout for product cards
  grid: {
    flexDirection: 'row',      // Arranges items in a row
    flexWrap: 'wrap',          // Allows items to move to next line
    justifyContent: 'center',  // Centers cards
  },

  // Individual product card
  card: {
    backgroundColor: '#fff',   // White background for each card
    borderRadius: 10,          // Rounded corners
    overflow: 'hidden',        // Hides anything outside the border
    margin: 10,                // Adds space around each card
    elevation: 3,              // Adds light shadow (Android)
    width: width * 0.42,       // Card takes 42% of screen width
    alignItems: 'center',      // Centers content inside card
  },

  // Product image
  image: {
    width: '100%',             // Image fills full width of card
    height: width * 0.28,      // Image height based on screen size
    resizeMode: 'cover',       // Image covers area without stretching
  },

  // Orange button below image
  button: {
    backgroundColor: '#ffa31a',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginTop: 8,
  },

  // Text inside the button
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  // Product price text
  price: {
    fontSize: 16,
    color: '#555',
    marginVertical: 8,
    textAlign: 'center',
  },

  // Footer text at bottom of page
  footer: {
    marginTop: 30,
    fontSize: 15,
    color: '#ff8000',
    textAlign: 'center',
    fontWeight: '500',
  },
});
