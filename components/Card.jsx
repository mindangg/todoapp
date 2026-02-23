import React, { useState } from 'react';
import { Pressable, Text, View, Modal, TouchableOpacity, TouchableWithoutFeedback } from 'react-native';
import { Link } from "expo-router";
import {Ionicons} from "@expo/vector-icons";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import AsyncStorage from "@react-native-async-storage/async-storage";

const Card = ({ note, loadNotes }) => {
    const [modalVisible, setModalVisible] = useState(false);
    const firstLine = note.body.split("\n")[0];
    console.log("firstLine", note);
    const deleteNote = async () => {
        const notes = JSON.parse(await AsyncStorage.getItem("notes")) || [];
        const updatedNotes = notes.filter(n => n.id !== note.id);
        await AsyncStorage.setItem("notes", JSON.stringify(updatedNotes));
        setModalVisible(false);
        loadNotes();
    };

    const pinNote = async () => {
        const notes = JSON.parse(await AsyncStorage.getItem("notes")) || [];
        const updatedNotes = notes.map(n => n.id === note.id ? { ...n, pinned: true } : n);
        await AsyncStorage.setItem("notes", JSON.stringify(updatedNotes));
        setModalVisible(false);
        loadNotes();
    };

    const duplicateNote = async () => {
        const notes = JSON.parse(await AsyncStorage.getItem("notes")) || [];
        const newNote = {
            ...note,
            id: Date.now().toString(),
            title: note.title ? note.title + " (bản sao)" : "",
            updatedAt: Date.now(),
        }
        const updatedNotes = [...notes, newNote];
        await AsyncStorage.setItem("notes", JSON.stringify(updatedNotes));
        setModalVisible(false);
        loadNotes()
    };

    return (
        <>
            <Link href={`/note/${note.id}`} asChild>
                <Pressable
                    onLongPress={() => setModalVisible(true)}
                    delayLongPress={400}
                >
                    {({ pressed }) => (
                        <View
                            className={`px-8 py-2 rounded-full border border-gray-100 ${
                                pressed ? "bg-gray-300" : "bg-white"
                            }`}
                        >
                            <Text className="text-xl font-bold" numberOfLines={1}>
                                {note.title || "Ghi chú mới"}
                            </Text>
                            <Text className="text-lg text-gray-600" numberOfLines={1}>
                                {firstLine || "Chưa có nội dung"}
                            </Text>
                        </View>
                    )}
                </Pressable>
            </Link>

            <Modal
                transparent
                visible={modalVisible}
                animationType="fade"
                onRequestClose={() => setModalVisible(false)}
            >
                <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
                    <View className="flex-1 bg-black/40 justify-center items-center">
                        <TouchableWithoutFeedback>
                            <View style={{
                                backgroundColor: '#fff',
                                borderRadius: 20,
                                paddingVertical: 24,
                                paddingHorizontal: 32,
                                flexDirection: 'row',
                                gap: 32,
                                shadowColor: '#000',
                                shadowOffset: { width: 0, height: 4 },
                                shadowOpacity: 0.15,
                                shadowRadius: 12,
                                elevation: 8,
                            }}>
                                <TouchableOpacity
                                    onPress={pinNote}
                                    className="items-center gap-1"
                                >
                                    <View className="w-14 h-14 rounded-2xl justify-center items-center">
                                        <MaterialCommunityIcons name="pin" size={24} color="black" />
                                    </View>
                                    <Text className="text-md text-black">Ghim</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    onPress={duplicateNote}
                                    className="items-center gap-1"
                                >
                                    <View className="w-14 h-14 rounded-2xl justify-center items-center">
                                        <Ionicons name="copy" size={24} color="black" />
                                    </View>
                                    <Text className="text-md text-black">Nhân bản</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    onPress={deleteNote}
                                    className="items-center gap-1"
                                >
                                    <View className="w-14 h-14 rounded-2xl justify-center items-center">
                                        <Ionicons name="trash" size={24} color="red" />
                                    </View>
                                    <Text className="text-md text-red-500">Xóa</Text>
                                </TouchableOpacity>
                            </View>
                        </TouchableWithoutFeedback>
                    </View>
                </TouchableWithoutFeedback>
            </Modal>
        </>
    );
};

export default Card;