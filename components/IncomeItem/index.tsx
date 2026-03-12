import { TIncomeData } from "@/utils/types";
import { FC } from "react";
import { Text, View } from "react-native";

const IncomeItem: FC<TIncomeData> = ({ amount, icon, title }) => {
  return (
    <View
      style={{ backgroundColor: "#1f2937", marginRight: 10 }}
      className="w-28 max-h-16  rounded-lg border p-3 border-gray-800"
    >
      <Text className="text-white">{title}</Text>
    </View>
  );
};

export default IncomeItem;
