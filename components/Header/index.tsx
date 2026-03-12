import { fonts } from "@/constants/fonts";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Images = {
  Face: require("@/assets/images/face.jpg"),
};

const Header = () => {
  return (
    <SafeAreaView className="bg-black w-full max-h-32">
      <View className="w-full flex-row justify-between items-center p-3">
        <View className="flex-row items-center">
          <Image source={Images.Face} className="h-12 w-12 mr-2 rounded-full" />
          <View>
            <Text
              className="text-white self-start font-bold"
              style={{ fontFamily: fonts.raleway_700 }}
            >
              Hi, Jenny
            </Text>
            <Text
              className="text-white text-sm"
              style={{ fontFamily: fonts.raleway_200 }}
            >
              Your Budget
            </Text>
          </View>
        </View>

        <TouchableOpacity className="border border-gray-100 px-3 py-2 self-start rounded-md flex-shrink-0">
          <Text
            className="text-white text-sm"
            style={{ fontFamily: fonts.raleway_500 }}
          >
            My Transactions
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Header;
