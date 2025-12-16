import { LucideIcon } from "lucide-react-native";
import React from "react";
import { Text, View } from "react-native";

interface Props {
  Icon: LucideIcon;
  title: string;
}

const ThemeButton = ({ Icon, title }: Props) => {
  return (
    <View className="bg-purple-500 h-[30px] rounded-full flex-row items-center justify-center">
      <Icon />
      <Text> {title} </Text>
    </View>
  );
};

export default ThemeButton;
