import React, { useState, useMemo } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { ChevronUp, ChevronDown, Calendar } from "lucide-react-native";

interface Plan {
  id: string;
  name: string;
  notes: string;
  day: string;
  time: string;
  date: string;
  completed: boolean;
}

interface AchievementData {
  day: string;
  completed: number;
  total: number;
  trend: "up" | "down" | "neutral";
}

interface AchievementDashboardProps {
  plans?: Plan[];
  onDateRangeChange?: (startDate: string, endDate: string) => void;
}

const AchievementDashboard = ({
  plans = [],
  onDateRangeChange = () => {},
}: AchievementDashboardProps) => {
  const [dateRange, setDateRange] = useState({
    startDate: "1 Mei 2024",
    endDate: "7 Mei 2024",
  });

  const [activeFilter, setActiveFilter] = useState("minggu");

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
    if (filter === "minggu") {
      setDateRange({ startDate: "1 Mei 2024", endDate: "7 Mei 2024" });
      onDateRangeChange("1 Mei 2024", "7 Mei 2024");
    } else if (filter === "bulan") {
      setDateRange({ startDate: "1 Mei 2024", endDate: "31 Mei 2024" });
      onDateRangeChange("1 Mei 2024", "31 Mei 2024");
    } else if (filter === "tahun") {
      setDateRange({ startDate: "1 Jan 2024", endDate: "31 Des 2024" });
      onDateRangeChange("1 Jan 2024", "31 Des 2024");
    }
  };

  const achievementData = useMemo(() => {
    const dayNames = [
      "Senin",
      "Selasa",
      "Rabu",
      "Kamis",
      "Jumat",
      "Sabtu",
      "Minggu",
    ];

    return dayNames.map((dayName, index) => {
      const dayPlans = plans.filter((plan) => plan.day === dayName);
      const completedPlans = dayPlans.filter((plan) => plan.completed);

      // Simple trend calculation based on completion rate
      const completionRate =
        dayPlans.length > 0 ? completedPlans.length / dayPlans.length : 0;
      let trend: "up" | "down" | "neutral" = "neutral";

      if (completionRate > 0.7) trend = "up";
      else if (completionRate < 0.3) trend = "down";

      return {
        day: dayName,
        completed: completedPlans.length,
        total: dayPlans.length,
        trend,
      };
    });
  }, [plans]);

  const calculateOverallCompletion = () => {
    const totalCompleted = achievementData.reduce(
      (sum, day) => sum + day.completed,
      0,
    );
    const totalPlans = achievementData.reduce((sum, day) => sum + day.total, 0);
    return {
      percentage:
        totalPlans > 0 ? Math.round((totalCompleted / totalPlans) * 100) : 0,
      completed: totalCompleted,
      total: totalPlans,
    };
  };

  const overallStats = calculateOverallCompletion();

  return (
    <View className="flex-1 bg-white p-4" style={{ width: 390 }}>
      {/* Header */}
      <View className="mb-6">
        <Text className="text-2xl font-bold text-[#8B4513]">
          Dashboard Pencapaian
        </Text>
        <Text className="text-sm text-gray-500">
          Lacak penyelesaian rencana harian Anda
        </Text>
      </View>

      {/* Date Range Selector */}
      <View className="mb-6 bg-[#F0FFF0] p-4 rounded-xl shadow-sm">
        <View className="flex-row justify-between items-center mb-3">
          <Text className="text-[#8B4513] font-semibold">Rentang Tanggal</Text>
          <View className="flex-row items-center">
            <Calendar size={16} color="#8B4513" />
            <Text className="ml-2 text-[#8B4513]">
              {dateRange.startDate} - {dateRange.endDate}
            </Text>
          </View>
        </View>

        <View className="flex-row bg-white rounded-lg overflow-hidden">
          <TouchableOpacity
            className={`flex-1 py-2 px-4 ${activeFilter === "minggu" ? "bg-[#90EE90]" : "bg-white"}`}
            onPress={() => handleFilterChange("minggu")}
          >
            <Text
              className={`text-center ${activeFilter === "minggu" ? "text-[#8B4513] font-bold" : "text-gray-500"}`}
            >
              Minggu
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className={`flex-1 py-2 px-4 ${activeFilter === "bulan" ? "bg-[#90EE90]" : "bg-white"}`}
            onPress={() => handleFilterChange("bulan")}
          >
            <Text
              className={`text-center ${activeFilter === "bulan" ? "text-[#8B4513] font-bold" : "text-gray-500"}`}
            >
              Bulan
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className={`flex-1 py-2 px-4 ${activeFilter === "tahun" ? "bg-[#90EE90]" : "bg-white"}`}
            onPress={() => handleFilterChange("tahun")}
          >
            <Text
              className={`text-center ${activeFilter === "tahun" ? "text-[#8B4513] font-bold" : "text-gray-500"}`}
            >
              Tahun
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Overall Stats */}
      <View className="mb-6 bg-[#F0FFF0] p-4 rounded-xl shadow-sm">
        <Text className="text-lg font-semibold text-[#8B4513] mb-2">
          Penyelesaian Keseluruhan
        </Text>
        <View className="flex-row justify-between items-center">
          <View>
            <Text className="text-3xl font-bold text-[#8B4513]">
              {overallStats.percentage}%
            </Text>
            <Text className="text-sm text-gray-500">
              {overallStats.completed} dari {overallStats.total} tugas
            </Text>
          </View>

          <View className="w-24 h-24 rounded-full border-8 border-[#90EE90] justify-center items-center">
            <Text className="text-xl font-bold text-[#8B4513]">
              {overallStats.percentage}%
            </Text>
          </View>
        </View>
      </View>

      {/* Daily Achievement Table */}
      <View className="flex-1 bg-[#F0FFF0] rounded-xl shadow-sm overflow-hidden">
        <View className="flex-row bg-[#90EE90] p-3">
          <Text className="flex-1 font-semibold text-[#8B4513]">Hari</Text>
          <Text className="w-20 text-center font-semibold text-[#8B4513]">
            Selesai
          </Text>
          <Text className="w-16 text-center font-semibold text-[#8B4513]">
            Tingkat
          </Text>
          <Text className="w-16 text-center font-semibold text-[#8B4513]">
            Tren
          </Text>
        </View>

        <ScrollView className="flex-1">
          {achievementData.map((item, index) => (
            <View
              key={index}
              className="flex-row p-3 border-b border-gray-100 bg-white"
            >
              <Text className="flex-1 text-[#8B4513]">{item.day}</Text>
              <Text className="w-20 text-center text-[#8B4513]">
                {item.completed}/{item.total}
              </Text>
              <Text className="w-16 text-center text-[#8B4513]">
                {item.total > 0
                  ? Math.round((item.completed / item.total) * 100)
                  : 0}
                %
              </Text>
              <View className="w-16 items-center justify-center">
                {item.trend === "up" && <ChevronUp size={20} color="#4CAF50" />}
                {item.trend === "down" && (
                  <ChevronDown size={20} color="#F44336" />
                )}
                {item.trend === "neutral" && (
                  <View className="w-4 h-1 bg-gray-400" />
                )}
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

export default AchievementDashboard;
