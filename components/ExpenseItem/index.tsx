import { fonts } from "@/constants/fonts";
import { TExpenseData } from "@/utils/types";
import { FC } from "react";
import { Text, View } from "react-native";

const ExpenseItem: FC<TExpenseData> = ({ name, amount, percent, color }) => {
  return (
    <View
      className="w-[90px] p-3 gap-3 max-h-[60px] rounded-lg"
      style={{
        backgroundColor: color,
        marginHorizontal: 6,
        height: 90,
        borderWidth: color.length < 1 ? 0.5 : 0,
        borderColor: "white",
      }}
    >
      <Text
        className="text-white text-sm"
        style={{ fontFamily: fonts.raleway_700 }}
      >
        {name}
      </Text>

      <Text
        style={{ fontFamily: fonts.raleway_700, color: "white", fontSize: 18 }}
      >
        {amount?.toLocaleString("en-NG", {
          style: "currency",
          currency: "NGN",
        })}
      </Text>

      <Text
        className="text-sm  text-white"
        style={{
          fontFamily: fonts.raleway_500,
        }}
      >
        {percent}%
      </Text>
    </View>
  );
};

export default ExpenseItem;
