import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "garden_plants_v1";

const msPerDay = 1000 * 60 * 60 * 24;

function toPositiveInt(value, fallback = 3) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return fallback;
  }
  return Math.floor(parsed);
}

export async function getPlants() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error("Error getting plants:", error);
    return [];
  }
}

export async function savePlants(plants) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(plants));
}

export async function addPlant(plantData) {
  const plants = await getPlants();

  const newPlant = {
    id: Date.now().toString(),
    name: plantData.name.trim(),
    species: plantData.species.trim(),
    location: plantData.location?.trim() || "Indoor",
    notes: plantData.notes?.trim() || "",
    photoUri: plantData.photoUri || "",
    wateringFrequencyDays: toPositiveInt(plantData.wateringFrequencyDays, 3),
    createdAt: new Date().toISOString(),
    lastWatered: null,
  };

  const updatedPlants = [newPlant, ...plants];
  await savePlants(updatedPlants);

  return newPlant;
}

export function getDaysSince(dateString) {
  if (!dateString) return null;

  const then = new Date(dateString);
  const now = new Date();
  return Math.floor((now - then) / msPerDay);
}

export function getPlantStatus(plant) {
  if (!plant.lastWatered) {
    return {
      due: true,
      label: "Needs first watering",
    };
  }

  const daysSince = getDaysSince(plant.lastWatered);

  if (daysSince >= plant.wateringFrequencyDays) {
    return {
      due: true,
      label: "Needs water today",
    };
  }

  return {
    due: false,
    label: `Water again in ${plant.wateringFrequencyDays - daysSince} day(s)`,
  };
}

export async function waterPlant(plantId) {
  const plants = await getPlants();

  let blockedMessage = "";

  const updatedPlants = plants.map((plant) => {
    if (plant.id !== plantId) return plant;

    const daysSince = getDaysSince(plant.lastWatered);

    if (daysSince !== null && daysSince < plant.wateringFrequencyDays) {
      blockedMessage =
        `${plant.name} was watered ${daysSince} day(s) ago. ` +
        `Wait about ${plant.wateringFrequencyDays - daysSince} more day(s) before watering again.`;
      return plant;
    }

    return {
      ...plant,
      lastWatered: new Date().toISOString(),
    };
  });

  if (blockedMessage) {
    return {
      success: false,
      message: blockedMessage,
      plants,
    };
  }

  await savePlants(updatedPlants);

  const wateredPlant = updatedPlants.find((plant) => plant.id === plantId);

  return {
    success: true,
    message: `${wateredPlant?.name || "Plant"} was marked as watered.`,
    plants: updatedPlants,
  };
}
