// --------------------------- IMPORTS ---------------------------

// Import React library to create components
import React from 'react';

// Import useful components from React Native for UI
import {
  View,              // A container for layout
  Text,              // For showing text
  StyleSheet,        // For styling components
  ScrollView,        // Allows scrolling when content is long
  Image,             // Displays images
  TouchableOpacity,  // Makes something clickable (like a button)
  Dimensions,        // Helps to get screen width and height for responsiveness
} from 'react-native';

// Import a helper library for font size that changes with screen size
import { RFPercentage } from 'react-native-responsive-fontsize';

// Get the current device’s screen width and height
const { width, height } = Dimensions.get('window');

// --------------------------- MAIN COMPONENT ---------------------------

// Define the main screen component for the Sale Page
export default function SaleScreen({ navigation }) {
  // Return the UI layout
  return (
    // ScrollView allows vertical scrolling if items exceed screen size
    <ScrollView contentContainerStyle={styles.container}>
      
      {/* ---------- HEADER ---------- */}
      <Text style={styles.logo}>
        Mega <Text style={styles.logoAccent}>Sale</Text> {/* "Mega Sale" title with colored word */}
      </Text>

      {/* Subtitle under the main heading */}
      <Text style={styles.subtitle}>Hot Discounts on Every Collection 🔥</Text>

      {/* ---------- WINTER SALE SECTION ---------- */}
      <Text style={styles.sectionTitle}>Winter Sale</Text>

      {/* Create a grid (two items in a row) */}
      <View style={styles.grid}>
        {/* First product card */}
        <ProductCard
          title="Blue Wool Pret"
          oldPrice="5000 RS"
          newPrice="3500 RS"
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcmRESJyMuWwgJhZ3cVKt-4t1a8_sUfI9-4A&s"
        />

        {/* Second product card */}
        <ProductCard
          title=" Unstitched"
          oldPrice="5500 RS"
          newPrice="4000 RS"
          image="https://faisalfabrics.pk/cdn/shop/files/VF-2039.jpg?v=1730817882"
        />
      </View>

      {/* ---------- SUMMER SALE SECTION ---------- */}
      <Text style={styles.sectionTitle}>Summer Sale</Text>

      <View style={styles.grid}>
        {/* First product card */}
        <ProductCard
          title=" Cotton Pret"
          oldPrice="4500 RS"
          newPrice="3000 RS"
          image="https://saleemfabrics.pk/cdn/shop/files/70_a5a69790-68a7-4cbb-90b4-29c37969e632.jpg?v=1753180863"
        />

        {/* Second product card */}
        <ProductCard
          title=" Unstitched"
          oldPrice="3500 RS"
          newPrice="2500 RS"
          image="https://janan.com/cdn/shop/files/U3528-YELLOW.jpg?v=1747925086&width=1080"
        />
      </View>

      {/* ---------- PERFUME SALE SECTION ---------- */}
      <Text style={styles.sectionTitle}>Perfume Sale</Text>

      <View style={styles.grid}>
        {/* First perfume card */}
        <ProductCard
          title="Aqua Breeze"
          oldPrice="7500 RS"
          newPrice="5500 RS"
          image="https://static-01.daraz.pk/p/8b34ef6a008e6ff1bcc90e47ecbc65d4.jpg"
        />

        {/* Second perfume card */}
        <ProductCard
          title="Blossom Rose"
          oldPrice="7000 RS"
          newPrice="5000 RS"
          image="https://walkeaze.com/cdn/shop/files/blossom-for-women-100-ml-walkeaze-6776757.jpg?v=1759245716"
        />
      </View>

      {/* ---------- FOOTER MESSAGE ---------- */}
      <Text style={styles.footer}>
        Shop Your Favorite Styles at Unbeatable Prices 💖
      </Text>
    </ScrollView>
  );
}

// --------------------------- REUSABLE PRODUCT CARD ---------------------------

// Create a separate component for each product card to reuse easily
function ProductCard({ title, image, oldPrice, newPrice }) {
  return (
    // Outer box for a product
    <View style={styles.card}>
      
      {/* Product image */}
      <Image source={{ uri: image }} style={styles.image} />

      {/* Clickable button showing product name */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>{title}</Text>
      </TouchableOpacity>

      {/* Old price (crossed out) */}
      <Text style={styles.oldPrice}>{oldPrice}</Text>

      {/* New price (highlighted) */}
      <Text style={styles.newPrice}>{newPrice}</Text>
    </View>
  );
}

// --------------------------- STYLES ---------------------------

const styles = StyleSheet.create({
  // Main page container styling
  container: {
    alignItems: 'center',          // Center items horizontally
    paddingVertical: height * 0.05, // Top and bottom padding (5% of screen height)
    backgroundColor: '#fff8f0',     // Light cream background
  },

  // Main heading ("Mega Sale")
  logo: {
    fontSize: RFPercentage(5), // Responsive large font
    fontWeight: 'bold',        // Bold text
    color: '#000',             // Black color
    textAlign: 'center',       // Center text
  },

  // Pink accent color for "Sale"
  logoAccent: {
    color: '#e60073',
  },

  // Subtitle below header
  subtitle: {
    fontSize: RFPercentage(2.8), // Slightly smaller font
    color: '#444',               // Gray color
    marginVertical: height * 0.01, // Space above and below
    textAlign: 'center',         // Center align text
  },

  // Section titles (Winter Sale, Summer Sale, etc.)
  sectionTitle: {
    fontSize: RFPercentage(4.5), // Large font size
    fontWeight: 'bold',          // Bold text
    color: '#e60073',            // Pink color
    marginTop: height * 0.04,    // Space above section
    marginBottom: height * 0.015,// Space below section
    textAlign: 'center',         // Center text
  },

  // Grid container for product cards
  grid: {
    flexDirection: 'row',        // Items appear side by side
    flexWrap: 'wrap',            // Move to next line if space ends
    justifyContent: 'center',    // Center all cards
  },

  // Single product card box
  card: {
    backgroundColor: '#fff',     // White background
    borderRadius: 12,            // Rounded corners
    overflow: 'hidden',          // Hide overflowing image parts
    margin: width * 0.025,       // Space between cards
    elevation: 3,                // Small shadow (Android)
    width: width * 0.43,         // Two cards per row
    alignItems: 'center',        // Center items horizontally inside the card
  },

  // Product image styling
  image: {
    width: '100%',               // Full width of the card
    height: width * 0.35,        // Height depends on screen width
    resizeMode: 'cover',         // Image covers area properly
  },

  // Button styling under each product image
  button: {
    backgroundColor: '#e60073',  // Pink button color
    paddingVertical: height * 0.01, // Top & bottom padding
    paddingHorizontal: width * 0.04, // Left & right padding
    borderRadius: 8,             // Rounded button corners
    marginTop: height * 0.01,    // Small gap above button
  },

  // Text inside the button
  buttonText: {
    color: '#fff',               // White text
    fontSize: RFPercentage(2.5), // Medium responsive font
    fontWeight: 'bold',          // Bold letters
    textAlign: 'center',         // Center text
  },

  // Old price styling (crossed out)
  oldPrice: {
    fontSize: RFPercentage(2.2), // Slightly smaller text
    color: '#999',               // Gray color
    textDecorationLine: 'line-through', // Crossed-out line
    textAlign: 'center',         // Center align
    marginTop: height * 0.005,   // Small top space
  },

  // New discounted price styling
  newPrice: {
    fontSize: RFPercentage(2.5), // Slightly larger than old price
    color: '#e60000',            // Red color for discount
    fontWeight: 'bold',          // Bold text
    textAlign: 'center',         // Center align
    marginBottom: height * 0.015,// Small bottom space
  },

  // Footer text at bottom of the page
  footer: {
    marginTop: height * 0.05,    // Space above footer
    fontSize: 15,                // Normal font size
    color: '#e60073',            // Pink color
    textAlign: 'center',         // Centered text
    fontWeight: '600',           // Slightly bold
  },
});
