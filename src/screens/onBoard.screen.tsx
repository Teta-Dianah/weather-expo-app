import { View, Text, Image, StyleSheet, TouchableHighlight } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { onBoardImage } from '../constants'
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigations/Navigation';

export default function OnBoardScreen() {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    return (
        <View style={style.root}>
            <LinearGradient
                colors={["black", "#362A84", "#7758D1", "#B397FD"]}
                style={StyleSheet.absoluteFill}
            />
            <SafeAreaView style={style.container} >
                <View style={style.imageWrapper} >
                    <Image source={onBoardImage.rain} style={style.image} resizeMode="contain" />
                </View>
                <View style={style.textWrapper} >
                    <Text style={style.title}>Weather</Text>
                    <Text style={style.subtitle}>ForeCasts</Text>
                    <TouchableHighlight style={style.button} onPress={() => navigation.navigate('Home')} >
                        <Text style={style.buttonText}>Get Started</Text>
                    </TouchableHighlight>
                </View>
            </SafeAreaView>
        </View>
    )
}

const style = StyleSheet.create({
    root: {
        flex: 1,
    },
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 40,
        width: "100%",
        maxWidth: 500,
        alignSelf: "center",
    },
    imageWrapper: {
        flex: 1,
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
    },
    image: {
        width: "80%",
        height: "100%",
    },
    textWrapper: {
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 30,
    },
    title: {
        fontSize: 40,
        color: "white",
        fontWeight: "900",
    },
    subtitle: {
        fontSize: 38,
        color: "#DDB130",
        fontWeight: "900",
    },
    button: {
        backgroundColor: "#DDB130",
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 30,
        marginTop: 20,
    },
    buttonText: {
        color: "#362A84",
        fontSize: 18,
        fontWeight: "700",
    },
})
