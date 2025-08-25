import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Modal,
} from "react-native";
import { Calendar, Clock, Plus, X } from "lucide-react-native";
import PlanItem from "./PlanItem";

interface Plan {
  id: string;
  name: string;
  notes: string;
  day: string;
  time: string;
  date: string;
  completed: boolean;
}

interface MainDashboardProps {
  plans?: Plan[];
  onAddPlan?: (plan: Omit<Plan, "id" | "completed">) => void;
  onCompletePlan?: (id: string) => void;
  onEditPlan?: (plan: Plan) => void;
  onDeletePlan?: (id: string) => void;
}

const DatePicker = ({
  selectedDate,
  onDateChange,
  onClose,
}: {
  selectedDate: string;
  onDateChange: (date: string) => void;
  onClose: () => void;
}) => {
  const [tempDate, setTempDate] = useState(
    selectedDate || new Date().toISOString().split("T")[0],
  );

  const handleConfirm = () => {
    onDateChange(tempDate);
    onClose();
  };

  return (
    <Modal transparent animationType="slide">
      <View className="flex-1 justify-center items-center bg-black/50">
        <View className="bg-white rounded-xl p-6 w-80">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-semibold text-[#8B4513]">
              Pilih Tanggal
            </Text>
            <TouchableOpacity onPress={onClose}>
              <X size={24} color="#8B4513" />
            </TouchableOpacity>
          </View>

          <TextInput
            className="bg-[#F5F5F5] border border-[#90EE90] rounded-lg p-3 text-center text-lg"
            value={tempDate}
            onChangeText={setTempDate}
            placeholder="YYYY-MM-DD"
          />

          <View className="flex-row mt-4">
            <TouchableOpacity
              className="flex-1 bg-gray-200 rounded-lg py-3 mr-2"
              onPress={onClose}
            >
              <Text className="text-center text-[#8B4513] font-semibold">
                Batal
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="flex-1 bg-[#90EE90] rounded-lg py-3 ml-2"
              onPress={handleConfirm}
            >
              <Text className="text-center text-[#8B4513] font-semibold">
                Konfirmasi
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default function MainDashboard({
  plans = [],
  onAddPlan = () => {},
  onCompletePlan = () => {},
  onEditPlan = () => {},
  onDeletePlan = () => {},
}: MainDashboardProps) {
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleAddPlan = () => {
    if (name.trim() && day.trim() && time.trim() && date.trim()) {
      // Validate time format (HH:MM)
      const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
      if (!timeRegex.test(time)) {
        alert("Format waktu tidak valid. Gunakan format HH:MM (mis. 15:30)");
        return;
      }

      onAddPlan({
        name: name.trim(),
        notes: notes.trim(),
        day: day.trim(),
        time: time.trim(),
        date: date.trim(),
      });

      // Clear form after successful addition
      setName("");
      setNotes("");
      setDay("");
      setTime("");
      setDate("");
    } else {
      alert(
        "Mohon lengkapi semua field yang wajib diisi (Nama, Hari, Waktu, Tanggal)",
      );
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-white"
    >
      <View className="flex-1 bg-white p-4">
        <Text className="text-2xl font-bold text-[#8B4513] mb-6">
          Perencana Harian
        </Text>

        {/* Add Plan Form */}
        <View className="bg-[#F5F5F5] rounded-xl p-4 mb-6 shadow-sm">
          <Text className="text-lg font-semibold text-[#8B4513] mb-2">
            Tambah Rencana Baru
          </Text>

          <View className="mb-3">
            <Text className="text-[#8B4513] mb-1">Nama Rencana</Text>
            <TextInput
              className="bg-white border border-[#90EE90] rounded-lg p-2"
              value={name}
              onChangeText={setName}
              placeholder="Masukkan nama rencana"
            />
          </View>

          <View className="mb-3">
            <Text className="text-[#8B4513] mb-1">Catatan</Text>
            <TextInput
              className="bg-white border border-[#90EE90] rounded-lg p-2"
              value={notes}
              onChangeText={setNotes}
              placeholder="Masukkan catatan"
              multiline
              numberOfLines={2}
            />
          </View>

          <View className="mb-3">
            <Text className="text-[#8B4513] mb-1">Tanggal</Text>
            <TouchableOpacity
              className="flex-row items-center bg-white border border-[#90EE90] rounded-lg p-2"
              onPress={() => setShowDatePicker(true)}
            >
              <Calendar size={16} color="#8B4513" />
              <Text className="flex-1 ml-2 text-gray-600">
                {date || "Pilih tanggal"}
              </Text>
            </TouchableOpacity>
          </View>

          <View className="flex-row mb-3">
            <View className="flex-1 mr-2">
              <Text className="text-[#8B4513] mb-1">Hari</Text>
              <TextInput
                className="bg-white border border-[#90EE90] rounded-lg p-2"
                value={day}
                onChangeText={setDay}
                placeholder="mis. Senin"
              />
            </View>

            <View className="flex-1 ml-2">
              <Text className="text-[#8B4513] mb-1">Waktu</Text>
              <View className="flex-row items-center bg-white border border-[#90EE90] rounded-lg p-2">
                <Clock size={16} color="#8B4513" />
                <TextInput
                  className="flex-1 ml-2 text-gray-600"
                  value={time}
                  onChangeText={setTime}
                  placeholder="HH:MM (mis. 15:30)"
                  keyboardType="numeric"
                />
              </View>
            </View>
          </View>

          <TouchableOpacity
            className="bg-[#90EE90] rounded-lg py-3 items-center flex-row justify-center"
            onPress={handleAddPlan}
          >
            <Plus size={18} color="#8B4513" />
            <Text className="text-[#8B4513] font-semibold ml-1">
              Tambah Rencana
            </Text>
          </TouchableOpacity>
        </View>

        {/* Plans List */}
        <Text className="text-lg font-semibold text-[#8B4513] mb-2">
          Rencana Anda
        </Text>
        <ScrollView className="flex-1">
          {plans.length > 0 ? (
            plans.map((plan) => (
              <PlanItem
                key={plan.id}
                id={plan.id}
                name={plan.name}
                notes={plan.notes}
                day={plan.day}
                time={plan.time}
                date={plan.date}
                isCompleted={plan.completed}
                onComplete={() => onCompletePlan(plan.id)}
                onEdit={() => onEditPlan(plan)}
                onDelete={() => onDeletePlan(plan.id)}
              />
            ))
          ) : (
            <View className="bg-[#F5F5F5] rounded-xl p-4 items-center justify-center">
              <Text className="text-[#8B4513] text-center">
                Belum ada rencana. Tambahkan rencana pertama Anda di atas!
              </Text>
            </View>
          )}
        </ScrollView>
      </View>

      {showDatePicker && (
        <DatePicker
          selectedDate={date}
          onDateChange={setDate}
          onClose={() => setShowDatePicker(false)}
        />
      )}
    </KeyboardAvoidingView>
  );
}
