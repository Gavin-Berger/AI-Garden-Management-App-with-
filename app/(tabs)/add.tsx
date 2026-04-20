import { router } from "expo-router";
import React from "react";
import { Alert } from "react-native";
import AddPlantScreen from "../../screens/AddPlantScreen";
import { addPlant } from "../../services/storage";

export default function AddTab() {
  const handleSave = async (plantData) => {
    try {
      await addPlant(plantData);
      Alert.alert("Saved", "Plant added successfully.");
      router.replace("/(tabs)");
    } catch (error) {
      Alert.alert("Error", "Could not save plant.");
      console.error(error);
    }
  };

  return (
    <AddPlantScreen
      onSave={handleSave}
      onCancel={() => router.replace("/(tabs)")}
    />
  );
}
