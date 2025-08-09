import React from "react";
import { View, Text, StyleSheet } from "react-native";

const BlogScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Blog</Text>
    </View>
  );
};

export default BlogScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 24, fontWeight: "600" },
});
