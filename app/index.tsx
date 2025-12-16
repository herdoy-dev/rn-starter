import ThemeButton from "@/components/ui/ThemeButton";
import { Home } from "lucide-react-native";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaView>
      <View className="flex items-center justify-center max-h-dvh">
        <ThemeButton title="Click Me" Icon={Home} />
      </View>
    </SafeAreaView>
  );
}
