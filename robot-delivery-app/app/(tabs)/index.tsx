import LocationCard from "@/components/ui/locationCard";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetFlatList,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { useFonts } from "expo-font";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";
import { logout } from "@/utils/auth";
import { useRouter } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function HomeScreen() {
  const router = useRouter();
  const [activeModal, setActiveModal] = useState<"pickup" | "dropoff" | null>(
    null
  );
  const bottomSheetRef = useRef<BottomSheet>(null);
  const [selectedPickup, setSelectedPickup] = useState(
    "Select Pickup Location"
  );
  const [selectedDropoff, setSelectedDropoff] = useState(
    "Select Dropoff Location"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const offices = [
    { id: "1", name: "Dr. Amneh Shaban's Office", location: "1215" },
    { id: "2", name: "Dr. Ahmad Shawar's Office", location: "1220" },
    { id: "3", name: "Dr. John Doe's Office", location: "1230" },
  ];
  const filteredOffices = offices.filter((office) => {
    const matchesSearch =
      office.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      office.location.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeModal === "pickup") {
      return matchesSearch && office.name !== selectedDropoff;
    }
    if (activeModal === "dropoff") {
      return matchesSearch && office.name !== selectedPickup;
    }
  });
  const [count, setCount] = useState(1000);
  useEffect(() => {
    const interval = setInterval(() => {
      setCount((count) => count + -1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  const [status, setStatus] = useState("Inactive");
  useEffect(() => {
    setStatus("Inactive");
  }, []);
  const [fontsLoaded] = useFonts({
    Micro5: require("../../assets/fonts/Micro5-Regular.ttf"),
  });
  const handleLogout = async () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            const success = await logout();
            if (success) {
              router.replace("/AuthGate");
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  if (!fontsLoaded) {
    return null;
  }
  return (
    <View style={{ flex: 1, backgroundColor: "#010821" }}>
      <ScrollView style={styles.container}>
        <View style={[styles.container, styles.welcomeContainer]}>
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
          >
            <Ionicons name="log-out-outline" size={24} color="#FF4444" />
          </TouchableOpacity>
          <Text
            style={{
              color: "#33BFDB",
              fontSize: 30,
              fontFamily: "Micro5",
              textAlign: "center",
            }}
          >
            FIT Express
          </Text>
        </View>
        <View style={styles.requestCarrierButtonContainer}>
          <TouchableOpacity style={styles.requestCarrierButton}>
            <Image
              style={{
                marginLeft: 10,
                alignContent: "center",
                alignItems: "center",
                width: 120,
                height: 120,
              }}
              source={require("../../assets/images/inactiveRobot.png")}
            ></Image>
          </TouchableOpacity>
          <View style={styles.statusContainer}>
            <Text style={styles.statusText}>Status:</Text>
            <Text
              style={[
                styles.statusText,
                {
                  color:
                    status === "Active"
                      ? "#44FF44"
                      : status === "Inactive"
                      ? "#FF4444"
                      : "#FFFF44",
                },
                { marginLeft: 3 },
              ]}
            >
              {status}
            </Text>
          </View>
          <View style={{ marginTop: 10, alignItems: "center" }}>
            <Text
              style={{ color: "#7C7F90", fontSize: 18, fontWeight: "semibold" }}
            >
              Estimated Arrival Time
            </Text>
            <Text
              style={{ color: "#ffffff", fontFamily: "Micro5", fontSize: 48 }}
            >
              {count}
            </Text>
          </View>
        </View>
        <View
          style={[
            styles.locationsContainer,
            {
              justifyContent: "center",
              alignItems: "center",
              marginBottom: 50,
            },
          ]}
        >
          <LocationCard
            professorName={selectedPickup ?? "Select Pickup Location"}
            locationType="Pickup Location"
            onPress={() => {
              setActiveModal("pickup");
              bottomSheetRef.current?.snapToIndex(0);
            }}
          />

          <View
            style={{
              width: "60%",
              height: 2,
              backgroundColor: "#ccc",
              marginHorizontal: 20,
              marginBottom: 10,
            }}
          />
          <LocationCard
            professorName={selectedDropoff ?? "Select Dropoff Location"}
            locationType="Dropoff Location"
            onPress={() => {
              console.log("Dropoff pressed, ref:", bottomSheetRef.current);
              setActiveModal("dropoff");
              bottomSheetRef.current?.snapToIndex(0);
            }}
          />
        </View>
      </ScrollView>

      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={useMemo(() => ["50%", "70%", "90%"], [])}
        enablePanDownToClose={true}
        backgroundStyle={{ backgroundColor: "#010821" }}
        handleIndicatorStyle={{ backgroundColor: "#33BFDB" }}
        backdropComponent={(props) => (
          <BottomSheetBackdrop
            {...props}
            disappearsOnIndex={-1}
            appearsOnIndex={0}
            pressBehavior="close"
          />
        )}
      >
        <BottomSheetView style={{ flex: 1, padding: 20 }}>
          <View
            style={[
              styles.searchInput,
              {
                flexDirection: "row",
                alignItems: "center",
                marginLeft: 16,
                marginBottom: 20,
              },
            ]}
          >
            <Image
              source={require("../../assets/images/searchIcon.png")}
              style={{ width: 32, height: 32, marginRight: 4 }}
            />
            <TextInput
              style={{ flex: 1, color: "#FFFFFF" }}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search..."
              placeholderTextColor={"gray"}
            />
          </View>

          <BottomSheetFlatList
            data={filteredOffices}
            keyExtractor={(item: { id: any }) => item.id}
            ListEmptyComponent={() => (
              <Text style={{ color: "#FFFFFF", textAlign: "center" }}>
                No locations found.
              </Text>
            )}
            renderItem={({
              item,
            }: {
              item: { name: string; location: string };
            }) => (
              console.log(filteredOffices),
              (
                <LocationCard
                  onPress={() => {
                    activeModal == "pickup"
                      ? setSelectedPickup(item.name)
                      : activeModal == "dropoff"
                      ? setSelectedDropoff(item.name)
                      : null;
                    bottomSheetRef.current?.close();
                    setSearchQuery("");
                  }}
                  professorName={item.name}
                  locationType={item.location}
                ></LocationCard>
              )
            )}
          ></BottomSheetFlatList>
        </BottomSheetView>
      </BottomSheet>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#010821",
    color: "#ffffff",
    padding: 20,
  },
  text: {
    color: "#ffffff",
  },

  welcomeContainer: {
    marginVertical: 50,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  logoutButton: {
    position: "absolute",
    top: 0,
    left: 0,
    padding: 10,
    zIndex: 10,
  },
  requestCarrierButton: {
    borderColor: "#33BFDB",
    borderWidth: 4,
    height: 180,
    width: 180,
    justifyContent: "center",
    alignContent: "center",
    alignItems: "center",
    borderRadius: 100,
    marginBottom: 20,
  },
  requestCarrierButtonContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  statusContainer: {
    flexDirection: "row",
  },
  statusText: {
    fontSize: 18,
    fontWeight: "semibold",
    color: "#ffffff",
    marginBottom: 10,
  },
  professorName: {
    color: "#FFFFFF",
    fontSize: 18,
    alignContent: "flex-start",
    alignItems: "flex-start",
  },
  locationsContainer: {
    borderColor: "#33BFDB",
    borderWidth: 2,
    borderRadius: 10,
    marginHorizontal: 16,
    padding: 16,
    paddingTop: 24,
  },
  locationsText: {
    color: "#FFFFFF",
  },
  searchInput: {
    backgroundColor: "#1a264290",
    flex: 1,
    borderRadius: 10,
    padding: 14,
    color: "#FFFFFF",
    fontSize: 16,
    marginRight: 16,
  },
});
