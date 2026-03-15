import { fonts } from "@/constants/fonts";
import { TSpendingItem } from "@/utils/types";
import { FC } from "react";
import { Text, View } from "react-native";

const SpendingItem: FC<TSpendingItem> = ({ children, title, date, amount }) => {
  return (
    <View className="flex-row items-center justify-between my-2">
      <View className="flex-row">
        {children}
        <View className="ml-2">
          <Text
            className="text-white text-sm font-bold"
            style={{ fontFamily: fonts.raleway_500 }}
          >
            {title}
          </Text>
          <Text
            className="text-white text-xs"
            style={{ fontFamily: fonts.raleway_200 }}
          >
            {date}
          </Text>
        </View>
      </View>
      <Text className="text-white text-base">
        {amount.toLocaleString("en-NG", {
          style: "currency",
          currency: "NGN",
        })}
      </Text>
    </View>
  );
};

export default SpendingItem;
