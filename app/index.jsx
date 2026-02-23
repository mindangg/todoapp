import {ScrollView, Keyboard, Text, TextInput, TouchableWithoutFeedback, View} from "react-native";
import Card from "../components/Card";
import {SafeAreaView} from "react-native-safe-area-context";
import {useCallback, useState} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {useFocusEffect, useRouter} from "expo-router";
import {Feather, Ionicons} from '@expo/vector-icons';

export default function Index() {
    const [notes, setNotes] = useState([]);
    const [search, setSearch] = useState("");
    const router = useRouter();

    const isSearching = search.trim().length > 0;

    const filteredNotes = notes.filter(n =>
        n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.body.toLowerCase().includes(search.toLowerCase())
    );

    const pinnedNotes = notes.filter(n => n.pinned);
    const unpinnedNotes = notes.filter(n => !n.pinned);

    const createNote = async () => {
        const saved = await AsyncStorage.getItem("notes");
        const existing = saved ? JSON.parse(saved) : [];
        const newNote = {
            id: Date.now().toString(),
            title: "",
            body: "",
            updatedAt: Date.now(),
            pinned: false
        }
        await AsyncStorage.setItem("notes", JSON.stringify([...existing, newNote]));
        router.push(`/note/${newNote.id}`);
    }

    const loadNotes = async () => {
        const saved = await AsyncStorage.getItem("notes");
        if (saved)
            setNotes(JSON.parse(saved));
    }

    useFocusEffect(
        useCallback(() => {
            loadNotes();
        }, [])
    );

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <SafeAreaView className="flex-1 bg-gray-100">
                <ScrollView
                    className="flex-1 px-6 pt-6"
                    contentContainerStyle={{ gap: 20, paddingBottom: 20 }}
                    keyboardShouldPersistTaps="handled"
                >
                    <View>
                        <Text className="text-4xl font-bold text-black">Ghi chú</Text>
                        <Text className="text-lg font-medium text-gray-600">
                            {notes.length} ghi chú
                        </Text>
                    </View>

                    {isSearching ? (
                        <View className="gap-3">
                            <Text className="text-xl font-bold text-black">Kết quả</Text>
                            {filteredNotes.length === 0 ? (
                                <Text className="text-gray-400 text-base">Không tìm thấy ghi chú nào.</Text>
                            ) : (
                                filteredNotes.map(item => (
                                    <Card key={item.id} note={item} loadNotes={loadNotes} />
                                ))
                            )}
                        </View>
                    ) : (
                        <>
                            {pinnedNotes.length > 0 && (
                                <View className="gap-3">
                                    <Text className="text-xl font-bold text-black">Đã ghim</Text>
                                    {pinnedNotes.map(item => (
                                        <Card key={item.id} note={item} loadNotes={loadNotes} />
                                    ))}
                                </View>
                            )}
                            <View className="gap-3">
                                <Text className="text-xl font-bold text-black">Ghi chú</Text>
                                {unpinnedNotes.map(item => (
                                    <Card key={item.id} note={item} loadNotes={loadNotes} />
                                ))}
                            </View>
                        </>
                    )}
                </ScrollView>

                <View className="mx-6 px-6 py-3 rounded-full bg-white flex-row items-center">
                    <Ionicons name="search-sharp" size={22} color="black" />
                    <TextInput
                        placeholder="Tìm kiếm..."
                        className="flex-1 ml-3 text-base"
                        placeholderTextColor="#9CA3AF"
                        value={search}
                        onChangeText={setSearch}
                    />
                    {isSearching ? (
                        <Feather name="x" size={22} color="black" onPress={() => setSearch("")} />
                    ) : (
                        <Feather name="edit" size={22} color="black" onPress={createNote} />
                    )}
                </View>
            </SafeAreaView>
        </TouchableWithoutFeedback>
    );
}