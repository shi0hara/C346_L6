// noinspection SpellCheckingInspection

import React, {useState} from 'react';
import {Image, View, ScrollView, Text, TextInput, Button, Alert, TouchableOpacity, ToastAndroid} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

const Question = ({ question, image, options, correctAnswer, onChange }) => {
    return (
        <View style={{ marginBottom: 30 }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>{question}</Text>
            <Image
                source={{ uri: image }}
                style={{ width: 370, height: 200, borderRadius: 10, marginBottom: 10 }}
            />
            <Picker
                selectedValue={onChange.selected}
                onValueChange={(value) => onChange.setSelected(value)}
                style={{ borderWidth: 1 }}
            >
                <Picker.Item label="Choose an answer..." value="" />
                {options.map((option, index) => (
                    <Picker.Item key={index} label={option} value={option} />
                ))}
            </Picker>
        </View>
    );
};

const QuizApp = () => {
    const [answer1, setAnswer1] = useState('');
    const [answer2, setAnswer2] = useState('');
    const [answer3, setAnswer3] = useState('');

    const checkAnswers = () => {
        let score = 0;

        if (answer1 === 'Porsche 718 Boxster') score++;
        if (answer2 === 'BMW M3 E46') score++;
        if (answer3 === 'Apollo Intensa Emozione') score++;

        let message = `You got ${score} out of 3 correct!`;

        if (score === 3) {
            message += '\nFantastic work!';
        } else if (score === 2) {
            message += '\nYou did alright!';
        } else {
            message += '\nBetter luck next time!';
        }

        Alert.alert('Quiz Results', message);
    };

    return (
        <ScrollView style={{ marginTop: 40, padding: 20 }}>
            <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' }}>
                <FontAwesome6 name="car" size={24} /> Car Quiz <FontAwesome6 name="car" size={24} />
            </Text>

            <Question
                question="1. What car is this?"
                image="https://www.topgear.com/sites/default/files/2021/09/PCGB20_0937_fine.jpg"
                options={['Porsche 718 Boxster', 'Ferrari 488 GTO', 'Lamborghini Murcielago']}
                correctAnswer="Porsche 718 Boxster"
                onChange={{ selected: answer1, setSelected: setAnswer1 }}
            />

            <Question
                question="2. What car is this?"
                image="https://bimmerlife.com/wp-content/uploads/2021/03/BMW-M3-GTR-Road-version-1-1-e1616983657640-1036x583.jpg"
                options={['Volkswagen Scirocco', 'Mercedes AMG C63', 'BMW M3 E46']}
                correctAnswer="BMW M3 E46"
                onChange={{ selected: answer2, setSelected: setAnswer2 }}
            />

            <Question
                question="3. What car is this?"
                image="https://diecastsociety.com/wp-content/uploads/2022/08/peako_82922-650x320.jpg"
                options={['Apollo Intensa Emozione', "Koenigsegg Sadair's Spear", 'Bugatti Bolide']}
                correctAnswer="Apollo Intensa Emozione"
                onChange={{ selected: answer3, setSelected: setAnswer3 }}
            />

            <View style={{ marginBottom: 40 }}>
                <Button title="Submit Answers" onPress={checkAnswers} />
            </View>
        </ScrollView>
    );
};

export default QuizApp;