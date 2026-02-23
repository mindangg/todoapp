import {Stack} from "expo-router";
import "../global.css"
import {MenuProvider} from "react-native-popup-menu";

export default function RootLayout() {
  return (
  <MenuProvider>
    <Stack>
         <Stack.Screen name="index" options={{ title: "", headerShown: false }} />
         <Stack.Screen name="note/[id]"
                       options={{
                           title: "",
                           headerStyle: { backgroundColor: "#fff" },
                           headerShadowVisible: false,
                       }} />
    </Stack>
  </MenuProvider>
  )
}
