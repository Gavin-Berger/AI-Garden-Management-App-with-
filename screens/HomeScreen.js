import * as Speech from "expo-speech";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { getDaysSince, getPlantStatus } from "../services/storage";

export default function HomeScreen({ plants, onWaterPlant }) {
  const speakPlantSummary = (plant) => {
    const status = getPlantStatus(plant);
    const lastWateredText = plant.lastWatered
      ? `${getDaysSince(plant.lastWatered)} day(s) ago`
      : "not yet";

    const message =
      `${plant.name}, a ${plant.species}. ` +
      `Location: ${plant.location}. ` +
      `Water every ${plant.wateringFrequencyDays} day(s). ` +
      `Last watered: ${lastWateredText}. ` +
      `Current status: ${status.label}.`;

    Speech.speak(message);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>AI Garden Manager</Text>
        <Text style={styles.subtitle}>
          Track plants, log watering, and avoid overwatering.
        </Text>
      </View>

      {plants.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>No plants yet</Text>
          <Text style={styles.emptyText}>
            Go to the Add Plant tab to save your first plant.
          </Text>
        </View>
      ) : (
        plants.map((plant) => {
          const status = getPlantStatus(plant);
          const lastWateredText = plant.lastWatered
            ? `${getDaysSince(plant.lastWatered)} day(s) ago`
            : "Never";

          return (
            <View key={plant.id} style={styles.card}>
              {plant.photoUri ? (
                <Image source={{ uri: plant.photoUri }} style={styles.image} />
              ) : (
                <View style={styles.imagePlaceholder}>
                  <Text style={styles.imagePlaceholderText}>No Photo</Text>
                </View>
              )}

              <View style={styles.cardBody}>
                <View style={styles.cardTopRow}>
                  <Text style={styles.plantName}>{plant.name}</Text>
                  <Text
                    style={[
                      styles.statusBadge,
                      status.due ? styles.statusDue : styles.statusOkay,
                    ]}
                  >
                    {status.label}
                  </Text>
                </View>

                <Text style={styles.detail}>Species: {plant.species}</Text>
                <Text style={styles.detail}>Location: {plant.location}</Text>
                <Text style={styles.detail}>
                  Water every {plant.wateringFrequencyDays} day(s)
                </Text>
                <Text style={styles.detail}>
                  Last watered: {lastWateredText}
                </Text>

                {plant.notes ? (
                  <Text style={styles.notes}>Notes: {plant.notes}</Text>
                ) : null}

                <View style={styles.buttonRow}>
                  <Pressable
                    style={styles.secondaryButton}
                    onPress={() => speakPlantSummary(plant)}
                  >
                    <Text style={styles.secondaryButtonText}>Speak</Text>
                  </Pressable>

                  <Pressable
                    style={styles.waterButton}
                    onPress={() => onWaterPlant(plant.id)}
                  >
                    <Text style={styles.waterButtonText}>Water Now</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          );
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 18,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#20321f",
  },
  subtitle: {
    marginTop: 6,
    fontSize: 15,
    color: "#4f6450",
  },
  emptyCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 6,
    color: "#20321f",
  },
  emptyText: {
    fontSize: 15,
    color: "#5d6b5f",
    lineHeight: 22,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    marginBottom: 16,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 180,
  },
  imagePlaceholder: {
    width: "100%",
    height: 180,
    backgroundColor: "#dbe7d7",
    alignItems: "center",
    justifyContent: "center",
  },
  imagePlaceholderText: {
    color: "#557255",
    fontWeight: "600",
  },
  cardBody: {
    padding: 16,
  },
  cardTopRow: {
    marginBottom: 10,
  },
  plantName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#20321f",
    marginBottom: 8,
  },
  statusBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    overflow: "hidden",
    fontWeight: "700",
  },
  statusDue: {
    backgroundColor: "#ffe7c2",
    color: "#8c4b00",
  },
  statusOkay: {
    backgroundColor: "#dff3df",
    color: "#246b2b",
  },
  detail: {
    fontSize: 15,
    color: "#465747",
    marginBottom: 4,
  },
  notes: {
    marginTop: 8,
    fontSize: 14,
    color: "#556556",
    fontStyle: "italic",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },
  secondaryButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#35653d",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#35653d",
    fontWeight: "700",
  },
  waterButton: {
    flex: 1,
    backgroundColor: "#35653d",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },
  waterButtonText: {
    color: "#ffffff",
    fontWeight: "700",
  },
});
