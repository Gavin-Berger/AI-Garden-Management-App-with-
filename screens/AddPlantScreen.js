import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import {
    Alert,
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

export default function AddPlantScreen({ onSave, onCancel }) {
  const [name, setName] = useState("");
  const [species, setSpecies] = useState("");
  const [location, setLocation] = useState("Indoor");
  const [wateringFrequencyDays, setWateringFrequencyDays] = useState("3");
  const [notes, setNotes] = useState("");
  const [photoUri, setPhotoUri] = useState("");

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission needed", "Please allow photo library access.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets?.length) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    if (!name.trim() || !species.trim()) {
      Alert.alert("Missing info", "Please enter a plant name and species.");
      return;
    }

    onSave({
      name,
      species,
      location,
      wateringFrequencyDays,
      notes,
      photoUri,
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Add Plant</Text>
      <Text style={styles.subtitle}>
        Save a plant and start tracking its watering schedule.
      </Text>

      <Text style={styles.label}>Plant name</Text>
      <TextInput
        style={styles.input}
        placeholder="My Basil"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Species</Text>
      <TextInput
        style={styles.input}
        placeholder="Basil"
        value={species}
        onChangeText={setSpecies}
      />

      <Text style={styles.label}>Location</Text>
      <TextInput
        style={styles.input}
        placeholder="Kitchen window"
        value={location}
        onChangeText={setLocation}
      />

      <Text style={styles.label}>Water every how many days?</Text>
      <TextInput
        style={styles.input}
        placeholder="3"
        keyboardType="numeric"
        value={wateringFrequencyDays}
        onChangeText={setWateringFrequencyDays}
      />

      <Text style={styles.label}>Notes</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Loves morning sun"
        multiline
        value={notes}
        onChangeText={setNotes}
      />

      <Pressable style={styles.imageButton} onPress={pickImage}>
        <Text style={styles.imageButtonText}>Choose Plant Photo</Text>
      </Pressable>

      {photoUri ? (
        <Image source={{ uri: photoUri }} style={styles.preview} />
      ) : null}

      <View style={styles.buttonRow}>
        <Pressable style={styles.cancelButton} onPress={onCancel}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </Pressable>

        <Pressable style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Plant</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 32,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#20321f",
  },
  subtitle: {
    marginTop: 6,
    marginBottom: 16,
    fontSize: 15,
    color: "#4f6450",
  },
  label: {
    marginTop: 12,
    marginBottom: 6,
    fontSize: 15,
    fontWeight: "600",
    color: "#304531",
  },
  input: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  imageButton: {
    marginTop: 16,
    backgroundColor: "#e4efe1",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  imageButtonText: {
    color: "#2f5734",
    fontWeight: "700",
  },
  preview: {
    width: "100%",
    height: 220,
    borderRadius: 14,
    marginTop: 14,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 20,
  },
  cancelButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#35653d",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  cancelButtonText: {
    color: "#35653d",
    fontWeight: "700",
  },
  saveButton: {
    flex: 1,
    backgroundColor: "#35653d",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  saveButtonText: {
    color: "#ffffff",
    fontWeight: "700",
  },
});
