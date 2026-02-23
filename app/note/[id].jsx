import React, {useEffect, useState} from 'react';
import {Keyboard, TextInput, TouchableWithoutFeedback, View} from 'react-native';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {useLocalSearchParams} from "expo-router";

const Note = () => {
    const { id } = useLocalSearchParams();

    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const loadNote = async () => {
            setLoaded(false);
            const saved = await AsyncStorage.getItem("notes");
            if (!saved)
                return

            const note = JSON.parse(saved).find(n => n.id === id);
            if (note) {
                setTitle(note.title);
                setBody(note.body);
            }
            console.log(note);
            setLoaded(true);
        }

        loadNote();
    }, [id]);

    useEffect(() => {
        const saveNote = async () => {
            if (!loaded) return

            const saved = await AsyncStorage.getItem("notes");

            const notes = JSON.parse(saved);
            const updatedNotes = notes.map(n =>
                n.id === id ? { ...n, title, body, updatedAt: Date.now() } : n);

            await AsyncStorage.setItem("notes", JSON.stringify(updatedNotes));
        }

        saveNote();
    }, [title, body, loaded]);

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View className="flex-1 bg-white">
                <View className="flex-1 px-6 pt-2">
                    <TextInput
                        value={title}
                        onChangeText={setTitle}
                        placeholder="Tiêu đề"
                        className="text-2xl font-bold text-black mb-4"
                    />
                    <TextInput
                        value={body}
                        onChangeText={setBody}
                        placeholder="Nội dung..."
                        className="text-lg text-gray-700 flex-1"
                        multiline
                    />
                </View>
            </View>
        </TouchableWithoutFeedback>
    );
};

export default Note;
