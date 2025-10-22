// --------------------------- IMPORTS ---------------------------

// Importing React (needed to build UI components)
import React from 'react';

// Importing built-in components and tools from React Native
import {
  View,              // Used as a container to hold other components
  Text,              // Used to display text on the screen
  StyleSheet,        // Used to create CSS-like styling
  ScrollView,        // Makes screen scrollable if content is long
  Image,             // Displays images from URLs or local files
  TouchableOpacity,  // Makes an element clickable (like a button)
  Dimensions,        // Gets screen width and height (for responsive design)
  Platform,          // Detects if app is running on Android or iOS
} from 'react-native';

// --------------------------- RESPONSIVE SETUP ---------------------------

// Get current screen width and height from the device
const { width, height } = Dimensions.get('window');

// Function that helps make text and layout sizes responsive (fit all screens)
const scale = (size) => (width / 375) * size; // 375 = base width (iPhone X size)

// --------------------------- MAIN COMPONENT ---------------------------

// Define the main functional component (screen)
export default function PerfumesScreen({ navigation }) {
  // Return means this is what we want to show on the screen
  return (
    // ScrollView lets you scroll vertically if items don’t fit on one screen
    <ScrollView contentContainerStyle={styles.container}>
      
      {/* --------------------------- HEADER SECTION --------------------------- */}
      {/* Big title at the top */}
      <Text style={styles.logo}>
        Perfume <Text style={styles.logoAccent}>Collection</Text>
      </Text>

      {/* Small subtitle text under the title */}
      <Text style={styles.subtitle}>Elegant Scents for Every Personality ✨</Text>

      {/* --------------------------- MEN SECTION --------------------------- */}
      {/* Section heading for men’s perfumes */}
      <Text style={styles.sectionTitle}>Men Perfumes</Text>

      {/* Grid container to hold all men perfume cards */}
      <View style={styles.grid}>
        
        {/* ---------- Men Perfume 1 ---------- */}
        <View style={styles.card}>
          {/* Display perfume image */}
          <Image
            source={{
              uri: 'https://static-01.daraz.pk/p/8b34ef6a008e6ff1bcc90e47ecbc65d4.jpg',
            }}
            style={styles.image}
          />
          {/* Clickable button showing perfume name */}
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Aqua Breeze</Text>
          </TouchableOpacity>
          {/* Price text under button */}
          <Text style={styles.price}>7500 RS</Text>
        </View>

        {/* ---------- Men Perfume 2 ---------- */}
        <View style={styles.card}>
          <Image
            source={{
              uri: 'https://m.media-amazon.com/images/I/61okSz-y30L._UF1000,1000_QL80_.jpg',
            }}
            style={styles.image}
          />
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Royal Noir</Text>
          </TouchableOpacity>
          <Text style={styles.price}>8500 RS</Text>
        </View>
      </View>

      {/* --------------------------- WOMEN SECTION --------------------------- */}
      {/* Section heading for women’s perfumes */}
      <Text style={styles.sectionTitle}>Women Perfumes</Text>

      {/* Grid container for women perfumes */}
      <View style={styles.grid}>
        
        {/* ---------- Women Perfume 1 ---------- */}
        <View style={styles.card}>
          <Image
            source={{
              uri: 'https://walkeaze.com/cdn/shop/files/blossom-for-women-100-ml-walkeaze-6776757.jpg?v=1759245716',
            }}
            style={styles.image}
          />
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Blossom Rose</Text>
          </TouchableOpacity>
          <Text style={styles.price}>7000 RS</Text>
        </View>

        {/* ---------- Women Perfume 2 ---------- */}
        <View style={styles.card}>
          <Image
            source={{
              uri: 'https://www.silkrute.com/images/detailed/4209/71zYxalwozL.jpg',
            }}
            style={styles.image}
          />
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Velvet Mist</Text>
          </TouchableOpacity>
          <Text style={styles.price}>9000 RS</Text>
        </View>
      </View>

      {/* --------------------------- FOOTER --------------------------- */}
      {/* Footer text shown at bottom of screen */}
      <Text style={styles.footer}>Smell Divine, Feel Confident 🌸</Text>
    </ScrollView>
  );
}

// --------------------------- STYLESHEET ---------------------------

// Here we define all the styling for our screen
const styles = StyleSheet.create({
  // Main container for the ScrollView content
  container: {
    alignItems: 'center',             // Center everything horizontally
    paddingVertical: scale(30),       // Add top and bottom space
    backgroundColor: '#fff0f5',       // Light pink background
  },

  // Large logo text (main heading)
  logo: {
    fontSize: scale(30),              // Big text size (adjusts with screen)
    fontWeight: 'bold',               // Bold text
    color: '#000',                    // Black color
    textAlign: 'center',              // Center align text
  },

  // Accent color (used for "Collection" part in title)
  logoAccent: {
    color: '#b30086',                 // Bright pink/purple color
  },

  // Subtitle text below logo
  subtitle: {
    fontSize: scale(16),              // Medium text
    color: '#555',                    // Gray color
    marginVertical: scale(8),         // Space above & below
    textAlign: 'center',              // Center align
  },

  // Section title (like "Men Perfumes" / "Women Perfumes")
  sectionTitle: {
    fontSize: scale(28),              // Large text (responsive)
    fontWeight: 'bold',               // Bold text
    color: '#e60073',                 // Pinkish color
    marginTop: scale(20),             // Space above
    marginBottom: scale(10),          // Space below
    textAlign: 'center',              // Centered
  },

  // Grid layout to arrange perfume cards in rows
  grid: {
    flexDirection: 'row',             // Arrange items side by side
    flexWrap: 'wrap',                 // Move items to next row if space ends
    justifyContent: 'center',         // Center all cards
  },

  // Each perfume card (container for image, button, price)
  card: {
    backgroundColor: '#fff',          // White background
    borderRadius: scale(10),          // Rounded corners
    overflow: 'hidden',               // Hide anything going outside card
    margin: scale(8),                 // Space around each card
    elevation: 3,                     // Shadow for Android (looks lifted)
    width: width * 0.42,              // Each card takes 42% of screen width (so 2 fit in one row)
    alignItems: 'center',             // Center everything inside card
  },

  // Perfume image style
  image: {
    width: '100%',                    // Image covers full width of card
    height: width * 0.3,              // Height based on screen width
    resizeMode: 'cover',              // Scale image to cover the box area
  },

  // Button below the image
  button: {
    backgroundColor: '#ff4da6',       // Pink button color
    paddingVertical: scale(6),        // Space top and bottom inside button
    paddingHorizontal: scale(10),     // Space left and right inside button
    borderRadius: scale(8),           // Rounded corners
    marginTop: scale(6),              // Space above the button
  },

  // Button text style
  buttonText: {
    color: '#fff',                    // White text
    fontSize: scale(14),              // Medium text size
    fontWeight: 'bold',               // Bold font
    textAlign: 'center',              // Center the text inside button
  },

  // Price text under each button
  price: {
    fontSize: scale(14),              // Medium font size
    color: '#555',                    // Gray text
    marginVertical: scale(6),         // Space above and below price
    textAlign: 'center',              // Centered text
  },

  // Footer text at bottom of screen
  footer: {
    marginTop: scale(20),             // Space above footer
    fontSize: 15,                     // Normal text size
    color: '#cc007a',                 // Pinkish color
    textAlign: 'center',              // Centered text
    fontWeight: '500',                // Semi-bold
    // Add extra space at bottom depending on platform (iOS or Android)
    marginBottom: Platform.OS === 'ios' ? scale(40) : scale(25),
  },
});
