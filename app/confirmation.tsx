import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function ConfirmationScreen() {
  const { studentId, fullName, course, yearLevel } = useLocalSearchParams<{
    studentId: string;
    fullName: string;
    course: string;
    yearLevel: string;
  }>();

  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Submission Successful!</Text>
      <Text>Student ID: {studentId}</Text>
      <Text>Full Name: {fullName}</Text>
      <Text>Course: {course}</Text>
      <Text>Year Level: {yearLevel}</Text>

      <View style={{ marginTop: 20 }}>
        <Button title="Go Back" onPress={() => router.back()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, marginBottom: 20 },
});
