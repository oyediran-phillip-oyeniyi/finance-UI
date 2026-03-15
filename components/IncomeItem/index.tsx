import { fonts } from "@/constants/fonts";
import { TIncomeData } from "@/utils/types";
import Entypo from "@expo/vector-icons/Entypo";
import { FC } from "react";
import { Text, View } from "react-native";

const IncomeItem: FC<Partial<TIncomeData>> = ({ amount, children, title }) => {
  return (
    <View
      style={{ backgroundColor: "#181818", marginRight: 10 }}
      className="w-32 rounded-xl border p-3"
    >
      <View className="justify-between items-center mb-3 flex-row">
        {children}
        <Entypo name="dots-three-horizontal" size={18} color="white" />
      </View>
      <Text
        className="text-white mb-3"
        style={{ fontFamily: fonts.raleway_500 }}
      >
        {title}
      </Text>
      <Text
        className="text-white text-2xl"
        style={{ fontFamily: fonts.raleway_700 }}
      >
        {Number(amount).toLocaleString("en-NG", {
          style: "currency",
          currency: "NGN",
        })}
      </Text>
    </View>
  );
};

export default IncomeItem;
