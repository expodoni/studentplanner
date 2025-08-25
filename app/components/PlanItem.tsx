import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Check, Edit2, Trash2 } from "lucide-react-native";

interface PlanItemProps {
  id?: string;
  name?: string;
  notes?: string;
  day?: string;
  time?: string;
  date?: string;
  isCompleted?: boolean;
  onComplete?: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const PlanItem = ({
  id = "1",
  name = "Belajar Matematika",
  notes = "Selesaikan latihan aljabar dari bab 5",
  day = "Senin",
  time = "15:00",
  date = "2024-01-15",
  isCompleted = false,
  onComplete = () => {},
  onEdit = () => {},
  onDelete = () => {},
}: PlanItemProps) => {
  return (
    <View className="bg-white rounded-xl p-4 mb-3 shadow-sm border border-gray-100 w-full">
      <View className="flex-row justify-between items-start">
        <View className="flex-1 pr-2">
          <Text
            className={`text-lg font-semibold ${isCompleted ? "text-gray-400 line-through" : "text-[#8B4513]"}`}
          >
            {name}
          </Text>
          <Text
            className={`text-sm mt-1 ${isCompleted ? "text-gray-400" : "text-gray-600"}`}
            numberOfLines={2}
          >
            {notes}
          </Text>
          <View className="flex-row mt-2 items-center flex-wrap">
            <View className="bg-[#90EE90]/20 px-2 py-1 rounded-md mr-2 mb-1">
              <Text className="text-xs text-[#8B4513]">{day}</Text>
            </View>
            <View className="bg-[#90EE90]/20 px-2 py-1 rounded-md mr-2 mb-1">
              <Text className="text-xs text-[#8B4513]">{time}</Text>
            </View>
            {date && (
              <View className="bg-[#90EE90]/20 px-2 py-1 rounded-md mb-1">
                <Text className="text-xs text-[#8B4513]">{date}</Text>
              </View>
            )}
          </View>
        </View>

        <View className="flex-row items-center">
          <TouchableOpacity
            className={`w-8 h-8 rounded-full ${isCompleted ? "bg-[#90EE90]" : "bg-gray-200"} items-center justify-center mr-2`}
            onPress={() => onComplete(id)}
          >
            <Check size={16} color={isCompleted ? "white" : "#90EE90"} />
          </TouchableOpacity>

          <TouchableOpacity
            className="w-8 h-8 rounded-full bg-gray-200 items-center justify-center mr-2"
            onPress={() => onEdit(id)}
          >
            <Edit2 size={16} color="#8B4513" />
          </TouchableOpacity>

          <TouchableOpacity
            className="w-8 h-8 rounded-full bg-gray-200 items-center justify-center"
            onPress={() => onDelete(id)}
          >
            <Trash2 size={16} color="#8B4513" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Status indicator */}
      <View
        className="absolute top-4 right-4 h-2 w-2 rounded-full bg-[#90EE90] opacity-80"
        style={{ display: isCompleted ? "flex" : "none" }}
      />
    </View>
  );
};

export default PlanItem;
