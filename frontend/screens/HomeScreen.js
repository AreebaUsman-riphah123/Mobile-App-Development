// --------------------------- IMPORTS ---------------------------

// Import React and required components
import React from 'react';
import {
  View,             // Container for layout
  Text,             // For displaying text
  StyleSheet,       // For creating styles
  ScrollView,       // Enables vertical scrolling
  Image,            // Displays images
  TouchableOpacity, // Makes elements clickable
  Dimensions,       // Gets screen dimensions for responsive UI
  Platform,         // Detects Android or iOS platform
} from 'react-native';

// Import icon library (for cart icon)
import { MaterialCommunityIcons } from '@expo/vector-icons';

// --------------------------- DIMENSIONS ---------------------------

// Get screen width for responsiveness
const { width } = Dimensions.get('window');

// Helper function to make sizes responsive across devices
const scale = (size) => (width / 375) * size; // 375 = base width (iPhone X)

// --------------------------- MAIN COMPONENT ---------------------------

export default function HomeScreen({ navigation }) {
  // Define theme colors (light mode)
  const themeStyles = {
    backgroundColor: '#f2f2f2', // Page background
    textColor: '#000',          // Text color
    accentColor: 'purple',      // Accent color (for highlights)
    cardColor: '#fff',          // Background color for cards and navbar
  };

  return (
    // ScrollView allows the entire page to scroll if needed
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: themeStyles.backgroundColor },
      ]}
    >
      {/* ---------------- NAVIGATION BAR ---------------- */}
      <View
        style={[
          styles.navbar,
          { backgroundColor: themeStyles.cardColor },
        ]}
      >
        {/* LEFT SIDE: Cart button with icon */}
        <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
          <MaterialCommunityIcons
            name="cart-outline"               // Shopping cart icon
            size={scale(28)}                  // Icon size (responsive)
            color={themeStyles.accentColor}   // Icon color (purple)
          />
        </TouchableOpacity>

        {/* RIGHT SIDE: Menu Buttons */}
        <View style={styles.navItemsRight}>
          {/* Map through menu items and create clickable buttons */}
          {['Winter', 'Summer', 'Perfumes', 'Sale'].map((item) => (
            <TouchableOpacity
              key={item}                          // Unique key for each item
              onPress={() => navigation.navigate(item)} // Navigate to screen
              style={styles.navButton}
            >
              <Text
                style={[
                  styles.navItem,
                  { color: themeStyles.accentColor, fontSize: scale(14) }, // Small text
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* ---------------- HEADER SECTION ---------------- */}
      <Text
        style={[
          styles.logo,
          { color: themeStyles.textColor, fontSize: scale(30) }, // Adjusted font size
        ]}
      >
        {/* "Shopping World" main heading */}
        Shopping <Text style={{ color: themeStyles.accentColor }}>World</Text>
      </Text>

      {/* Welcome title */}
      <Text
        style={[
          styles.title,
          { color: themeStyles.accentColor, fontSize: scale(22) },
        ]}
      >
        Welcome to our Online Store
      </Text>

      {/* Subtitle below title */}
      <Text
        style={[
          styles.subtitle,
          { color: themeStyles.accentColor, fontSize: scale(18) },
        ]}
      >
        Browse Categories Below
      </Text>

      {/* ---------------- GRID OF CATEGORIES ---------------- */}
      <View style={styles.grid}>
        {/* Array of categories displayed as clickable cards */}
        {[
          {
            title: 'Winter Collection', // Category name
            img: 'https://thumb.photo-ac.com/0c/0c9ae29ad414fae1f17115461df5bc6a_t.jpeg', // Image URL
            screen: 'Winter', // Navigation target
          },
          {
            title: 'Summer Collection',
            img: 'https://saifullahstore.com/cdn/shop/files/IMG-20240304-WA0254.jpg?v=1713650627&width=1445',
            screen: 'Summer',
          },
          {
            title: 'Perfumes',
            img: 'https://broche.pk/cdn/shop/files/Broche_Love_Perfume_15ml.jpg?v=1727937806',
            screen: 'Perfumes',
          },
          {
            title: 'Sale',
            img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b',
            screen: 'Sale',
          },
        ].map((item) => (
          // Each card is clickable and navigates to its screen
          <TouchableOpacity
            key={item.title}
            style={[styles.card, { backgroundColor: themeStyles.cardColor }]}
            onPress={() => navigation.navigate(item.screen)}
          >
            {/* Category image */}
            <Image source={{ uri: item.img }} style={styles.image} />

            {/* Category title below image */}
            <Text
              style={[
                styles.cardText,
                { color: themeStyles.accentColor, fontSize: scale(16) },
              ]}
            >
              {item.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ---------------- FOOTER SECTION ---------------- */}
      <Text
        style={[
          styles.footer,
          { color: themeStyles.accentColor, fontSize: scale(16) },
        ]}
      >
        Enjoy by Exploring the Application
      </Text>
    </ScrollView>
  );
}

// --------------------------- STYLESHEET ---------------------------

const styles = StyleSheet.create({
  // Main container for the page
  container: {
    alignItems: 'center',       // Center everything horizontally
    paddingVertical: scale(30), // Add top/bottom spacing
  },

  // Top navigation bar style
  navbar: {
    flexDirection: 'row',          // Horizontal layout
    justifyContent: 'space-between', // Space between cart and menu
    alignItems: 'center',          // Vertically center elements
    width: '100%',                 // Full width of screen
    paddingVertical: scale(10),    // Top and bottom padding
    paddingHorizontal: scale(15),  // Side padding
    borderBottomWidth: 1,          // Thin bottom border
    borderBottomColor: '#ccc',     // Border color
    elevation: 3,                  // Drop shadow (Android)
  },

  // Container for the right-side nav buttons
  navItemsRight: {
    flexDirection: 'row', // Place buttons horizontally
    alignItems: 'center', // Center them vertically
  },

  // Small margin between nav buttons
  navButton: {
    marginLeft: scale(8),
  },

  // Text style for each nav button
  navItem: {
    fontWeight: '600', // Slightly bold text
  },

  // Logo / app name style
  logo: {
    fontWeight: 'bold',   // Bold font for "Shopping World"
    textAlign: 'center',  // Centered text
    marginTop: scale(20), // Space above
  },

  // Main title below logo
  title: {
    fontWeight: '600',
    marginVertical: scale(8),
    textAlign: 'center',
  },

  // Subtitle text style
  subtitle: {
    marginBottom: scale(15),
    textAlign: 'center',
  },

  // Category grid container
  grid: {
    flexDirection: 'row',  // Arrange horizontally
    flexWrap: 'wrap',      // Wrap items to next line
    justifyContent: 'center',
  },

  // Individual card style
  card: {
    borderRadius: 10,     // Rounded corners
    overflow: 'hidden',   // Hide overflowed content
    margin: scale(8),     // Space between cards
    elevation: 3,         // Shadow for Android
    width: width * 0.42,  // Responsive width (2 per row)
    alignItems: 'center', // Center image and text
  },

  // Image inside each card
  image: {
    width: '100%',
    height: width * 0.3,
    resizeMode: 'cover',  // Cover the whole space
  },

  // Card title text
  cardText: {
    fontWeight: 'bold',
    padding: scale(10),
    textAlign: 'center',
  },

  // Footer text at bottom
  footer: {
    marginTop: scale(20),
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: Platform.OS === 'ios' ? scale(40) : scale(20), // Extra padding for iOS
  },
});
