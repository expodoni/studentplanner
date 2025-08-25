import React, { useState } from "react";
import { View, Text, StyleSheet, SafeAreaView } from "react-native";
import { StatusBar } from "expo-status-bar";
import MainDashboard from "./components/MainDashboard";
import AchievementDashboard from "./components/AchievementDashboard";
import TabNavigation from "./components/TabNavigation";

interface Plan {
  id: string;
  name: string;
  notes: string;
  day: string;
  time: string;
  date: string;
  completed: boolean;
}

export default function App() {
  const [activeTab, setActiveTab] = useState("plans");
  const [plans, setPlans] = useState<Plan[]>([
    {
      id: "1",
      name: "Tugas Matematika",
      notes: "Selesaikan latihan 1-10",
      day: "Senin",
      time: "15:00",
      date: "2024-01-15",
      completed: false,
    },
    {
      id: "2",
      name: "Esai Bahasa Inggris",
      notes: "Tulis 500 kata tentang perubahan iklim",
      day: "Selasa",
      time: "16:30",
      date: "2024-01-16",
      completed: true,
    },
    {
      id: "3",
      name: "Proyek Sains",
      notes: "Riset sumber energi terbarukan",
      day: "Rabu",
      time: "14:00",
      date: "2024-01-17",
      completed: false,
    },
  ]);

  const handleAddPlan = (newPlan: Omit<Plan, "id" | "completed">) => {
    const plan: Plan = {
      ...newPlan,
      id: Date.now().toString(),
      completed: false,
    };
    setPlans((prev) => [...prev, plan]);
  };

  const handleCompletePlan = (id: string) => {
    setPlans((prev) =>
      prev.map((plan) =>
        plan.id === id ? { ...plan, completed: !plan.completed } : plan,
      ),
    );
  };

  const handleEditPlan = (updatedPlan: Plan) => {
    setPlans((prev) =>
      prev.map((plan) => (plan.id === updatedPlan.id ? updatedPlan : plan)),
    );
  };

  const handleDeletePlan = (id: string) => {
    setPlans((prev) => prev.filter((plan) => plan.id !== id));
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar style="dark" />
      <View className="flex-1 bg-white">
        {/* App Header */}
        <View className="py-4 px-5 bg-green-100 border-b border-green-200">
          <Text className="text-2xl font-bold text-center text-brown-700">
            {activeTab === "plans" ? "Perencana Harian" : "Pencapaian"}
          </Text>
        </View>

        {/* Main Content Area */}
        <View className="flex-1">
          {activeTab === "plans" ? (
            <MainDashboard
              plans={plans}
              onAddPlan={handleAddPlan}
              onCompletePlan={handleCompletePlan}
              onEditPlan={handleEditPlan}
              onDeletePlan={handleDeletePlan}
            />
          ) : (
            <AchievementDashboard plans={plans} />
          )}
        </View>

        {/* Bottom Tab Navigation */}
        <TabNavigation
          activeTab={activeTab}
          onChangeTab={(tab) => setActiveTab(tab)}
        />
      </View>
    </SafeAreaView>
  );
}
