import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Calendar, BarChart3 } from "lucide-react-native";

interface TabNavigationProps {
  activeTab?: "plans" | "achievements";
  onChangeTab?: (tab: "plans" | "achievements") => void;
}

const TabNavigation = ({
  activeTab = "plans",
  onChangeTab = () => {},
}: TabNavigationProps) => {
  const handleTabPress = (tab: "plans" | "achievements") => {
    onChangeTab(tab);
  };

  return (
    <View className="bg-white w-full h-20 border-t border-gray-200 flex-row justify-around items-center px-4 shadow-sm">
      <TouchableOpacity
        className={`flex-1 items-center justify-center py-2 ${activeTab === "plans" ? "opacity-100" : "opacity-50"}`}
        onPress={() => handleTabPress("plans")}
      >
        <Calendar
          size={24}
          color={activeTab === "plans" ? "#86efac" : "#a8a29e"}
          strokeWidth={activeTab === "plans" ? 2.5 : 1.5}
        />
        <Text
          className={`mt-1 text-xs ${activeTab === "plans" ? "text-green-300 font-medium" : "text-stone-400"}`}
        >
          Rencana
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        className={`flex-1 items-center justify-center py-2 ${activeTab === "achievements" ? "opacity-100" : "opacity-50"}`}
        onPress={() => handleTabPress("achievements")}
      >
        <BarChart3
          size={24}
          color={activeTab === "achievements" ? "#86efac" : "#a8a29e"}
          strokeWidth={activeTab === "achievements" ? 2.5 : 1.5}
        />
        <Text
          className={`mt-1 text-xs ${activeTab === "achievements" ? "text-green-300 font-medium" : "text-stone-400"}`}
        >
          Pencapaian
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default TabNavigation;
