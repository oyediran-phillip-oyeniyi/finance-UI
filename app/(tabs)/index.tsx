import Header from "@/components/Header";

import ExpenseItem from "@/components/ExpenseItem";
import { fonts } from "@/constants/fonts";
import { expenseData, incomeData, pieData } from "@/utils/data";
import AntDesign from "@expo/vector-icons/AntDesign";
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
              data={pieData}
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
                      {pieData[state].text}
                    </Text>
                  </View>
                );
              }}
            />
          </View>
        </View>

        <View className="flex-row flex" style={{ marginTop: 30 }}>
          <TouchableOpacity
            className="h-[60px] w-[50px] rounded-lg"
            style={{
              borderStyle: "dashed",
              borderColor: "white",
              borderWidth: 0.5,
              justifyContent: "center",
              alignContent: "center",
              marginRight: 6,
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
                  percent={item.percent}
                  amount={item.amount}
                />
              );
            }}
          />
        </View>

        <View style={{ marginTop: 30 }}>
          <Text
            style={{
              fontFamily: fonts.raleway_700,
              fontSize: 20,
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
              return <IncomeItem title={item.title} />;
            }}
          />
        </View>
      </ScrollView>
    </>
  );
};

export default Home;
