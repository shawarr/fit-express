import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
export default function LocationCard({
  professorName,
  locationType,
  onPress,
}: {
  professorName?: string;
  locationType?: string;
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity style={styles.cardsContainer} onPress={onPress}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#1a264290",
          padding: 15,
          borderRadius: 10,
          width: "100%",
          marginBottom: 10,
          shadowColor: "#000",
        }}
      >
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
            marginRight: 10,
          }}
        >
          <Image
            style={{
              width: 50,
              height: 50,
              borderRadius: 25,
              marginRight: 10,
            }}
            source={require("../../assets/images/femaleAvatar.png")}
          />
          <View style={{ marginRight: 40 }}>
            <Text style={styles.professorName}>{professorName}</Text>
            <Text style={styles.locationsText}>{locationType}</Text>
          </View>
        </View>
        <View>
          <Text
            style={{
              color: "#FFFFFF",
              marginLeft: 10,
            }}
          >
            {" "}
            {">"}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  professorName: {
    color: "#FFFFFF",
    fontSize: 18,
    flexShrink: 1,
    flexWrap: "wrap",
    marginRight: 10,
  },
  locationsText: {
    color: "#7C7F90",
  },
  cardsContainer: {
    justifyContent: "center",
  },
});
