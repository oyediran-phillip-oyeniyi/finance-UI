import Header from "@/components/Header";

import ExpenseItem from "@/components/ExpenseItem";
import SpendingItem from "@/components/SpendingItem";
import { fonts } from "@/constants/fonts";
import { expenseData, incomeData, spendingData } from "@/utils/data";
import AntDesign from "@expo/vector-icons/AntDesign";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Stack } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { PieChart } from "react-native-gifted-charts";

import IncomeItem from "@/components/IncomeItem";
const Home = () => {
  const iconChoice = (value: string): React.ReactNode => {
    switch (value.toLowerCase()) {
      case "wallet":
        return <Entypo name="wallet" size={16} color="#e5e7eb" />;
      case "laptop":
        return <FontAwesome name="laptop" size={16} color="#e5e7eb" />;
      case "briefcase":
        return <FontAwesome name="briefcase" size={16} color="#e5e7eb" />;
      case "trending-up":
        return <Ionicons name="trending-up" size={16} color="#e5e7eb" />;
      case "pie-chart":
        return <AntDesign name="pie-chart" size={16} color="#e5e7eb" />;
      case "tool":
        return <Entypo name="tools" size={16} color="#e5e7eb" />;
      case "home":
        return <Entypo name="home" size={16} color="#e5e7eb" />;
      case "gift":
        return <Feather name="gift" size={16} color="#e5e7eb" />;
      case "film-outline":
        return <MaterialCommunityIcons name="netflix" size={14} color="#e5e7eb" />
      case "musical-notes-outline":
        return <Entypo name="spotify" size={14} color="#e5e7eb" />;
      case "cart-outline":
        return <AntDesign name="shopping-cart" size={14} color="#e5e7eb" />;
      case "car-outline":
        return <FontAwesome5 name="uber" size={14} color="#e5e7eb" />;
      case "flash-outline":
        return <MaterialIcons name="electric-bolt" size={14} color="#e5e7eb" />;
      case "cafe-outline":
        return <Feather name="coffee" size={14} color="#e5e7eb" />;
      case "barbell-outline":
        return <FontAwesome6 name="dumbbell" size={14} color="#e5e7eb" />;
      case "phone-portrait-outline":
        return <MaterialIcons name="perm-data-setting" size={14} color="#e5e7eb" />
      default:
        return <></>;
    }
  };
  const [state, setState] = useState(0);
  return (
    <>
      <Stack.Screen
        options={{
          header: () => <Header />,
        }}
      />
      <ScrollView
        contentContainerStyle={{
          backgroundColor: "black",
          flexGrow: 1,
          paddingHorizontal: 12,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row justify-between items-center">
          <View>
            <Text
              className="text-white text-sm font-bold"
              style={{ fontFamily: fonts.raleway_500, marginBottom: 8 }}
            >
              My Expenses
            </Text>
            <Text
              className="text-white text-3xl"
              style={{ fontFamily: fonts.raleway_700 }}
            >
              {(1475).toLocaleString("en-NG", {
                style: "currency",
                currency: "NGN",
              })}
            </Text>
          </View>

          <View>
            <PieChart
              data={expenseData}
              donut
              onPress={(_item: any, index: number) => setState(index)}
              sectionAutoFocus
              radius={60}
              focusOnPress
              innerRadius={40}
              semiCircle
              innerCircleColor={"black"}
              centerLabelComponent={() => {
                return (
                  <View
                    style={{ justifyContent: "center", alignItems: "center" }}
                  >
                    <Text
                      style={{
                        fontSize: 20,
                        color: "white",
                        fontWeight: "bold",
                      }}
                    >
                      {expenseData[state].text}%
                    </Text>
                  </View>
                );
              }}
            />
          </View>
        </View>

        <View className="flex-row flex" style={{ marginTop: 30 }}>
          <TouchableOpacity
            className="w-[50px] rounded-lg"
            style={{
              borderStyle: "dashed",
              borderColor: "white",
              borderWidth: 0.5,
              justifyContent: "center",
              alignContent: "center",
              marginRight: 5,
            }}
          >
            <AntDesign
              name="plus"
              size={24}
              color="white"
              style={{ alignSelf: "center" }}
            />
          </TouchableOpacity>
          <FlatList
            data={expenseData}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => {
              return (
                <ExpenseItem
                  name={item.name}
                  color={item.color}
                  text={item.text}
                  value={item.value}
                />
              );
            }}
          />
        </View>

        <View style={{ marginTop: 30 }}>
          <Text
            style={{
              fontFamily: fonts.raleway_700,
              fontSize: 18,
              marginBottom: 10,
            }}
            className="text-white"
          >
            My Income
          </Text>

          <FlatList
            data={incomeData}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => {
              return (
                <IncomeItem amount={item.amount} title={item.title}>
                  <View
                    className="border border-gray-200"
                    style={{ borderRadius: 30, padding: 5 }}
                  >
                    {iconChoice(item.icon)}
                  </View>
                </IncomeItem>
              );
            }}
          />
        </View>

        <View style={{ marginTop: 30 }}>
          <Text
            style={{
              fontFamily: fonts.raleway_700,
              fontSize: 18,
              marginBottom: 10,
            }}
            className="text-white"
          >
            Spending
          </Text>

          <View>
            {spendingData.map((item, index) => (
              <SpendingItem
                key={index}
                title={item.title}
                amount={item.amount}
                date={item.date}
              >
                <View
                  className="p-2 items-center bg-[#181818]"
                  style={{ borderRadius: 30 }}
                >
                  {iconChoice(String(item.icon))}
                </View>
              </SpendingItem>
            ))}
          </View>
        </View>
      </ScrollView>
    </>
  );
};

export default Home;
