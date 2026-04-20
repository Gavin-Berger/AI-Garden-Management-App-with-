import { useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import { Alert } from "react-native";
import HomeScreen from "../../screens/HomeScreen";
import { getPlants, waterPlant } from "../../services/storage";

export default function HomeTab() {
  const [plants, setPlants] = useState([]);

  const loadPlants = async () => {
    try {
      const storedPlants = await getPlants();
      setPlants(storedPlants);
    } catch (error) {
      Alert.alert("Error", "Could not load plants.");
      console.error(error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadPlants();
    }, []),
  );

  const handleWaterPlant = async (plantId) => {
    try {
      const result = await waterPlant(plantId);

      if (!result.success) {
        Alert.alert("Too soon", result.message);
        return;
      }

      setPlants(result.plants);
      Alert.alert("Logged", result.message);
    } catch (error) {
      Alert.alert("Error", "Could not log watering.");
      console.error(error);
    }
  };

  return <HomeScreen plants={plants} onWaterPlant={handleWaterPlant} />;
}
