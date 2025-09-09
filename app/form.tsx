import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function FormScreen() {
  const [studentId, setStudentId] = useState<string>("");
  const [fullName, setFullName] = useState<string>("");
  const [course, setCourse] = useState<string>("");
  const [yearLevel, setYearLevel] = useState<string>("");

  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter Student Details</Text>

      <TextInput
        placeholder="Student ID"
        value={studentId}
        onChangeText={setStudentId}
        style={styles.input}
      />
      <TextInput
        placeholder="Full Name"
        value={fullName}
        onChangeText={setFullName}
        style={styles.input}
      />
      <TextInput
        placeholder="Course"
        value={course}
        onChangeText={setCourse}
        style={styles.input}
      />
      <TextInput
        placeholder="Year Level"
        value={yearLevel}
        onChangeText={setYearLevel}
        style={styles.input}
      />

      <Button
        title="Submit"
        onPress={() =>
          router.push({
            pathname: "/confirmation",
            params: { studentId, fullName, course, yearLevel },
          })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, marginBottom: 10 },
  input: {
    borderWidth: 1,
    padding: 8,
    marginBottom: 10,
    borderRadius: 5,
  },
});
