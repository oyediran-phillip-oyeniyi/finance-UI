import { colors } from "@/constants/colors";
import { styles } from "@/constants/style";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs } from "expo-router";
import { View, useWindowDimensions } from "react-native";

const TabsLayout = () => {
  const TAB_WIDTH = 150;
  const screenWidth = useWindowDimensions().width;
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          position: "absolute",
          backgroundColor: colors.grey,
          bottom: 40,
          height: 60,
          width: TAB_WIDTH,
          paddingHorizontal: 10,
          marginHorizontal: (screenWidth - TAB_WIDTH) / 2,
          paddingVertical: 8,
          borderRadius: 40,
          left: 120,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          borderTopWidth: 1,
          borderWidth: 1,
          borderColor: "#333",
          borderTopColor: "#333",
        },
        tabBarItemStyle: {
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          marginTop: 20,
        },
        tabBarShowLabel: false,
        tabBarInactiveTintColor: "#999",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <View
              style={[
                styles.tabsIcon,
                { backgroundColor: focused ? colors.tintColor : colors.grey },
              ]}
            >
              <Feather name="pie-chart" size={18} color="white" />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="transactions"
        options={{
          tabBarIcon: ({ focused }) => (
            <View
              style={[
                styles.tabsIcon,
                { backgroundColor: focused ? colors.tintColor : colors.grey },
              ]}
            >
              <AntDesign name="swap" size={18} color="white" />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <View
              style={[
                styles.tabsIcon,
                { backgroundColor: focused ? colors.tintColor : colors.grey },
              ]}
            >
              <FontAwesome name="user-o" size={18} color="white" />
            </View>
          ),
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
