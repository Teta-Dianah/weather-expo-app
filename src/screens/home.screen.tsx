import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { homeImage, onBoardImage } from '../constants';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigations/Navigation';

type HourItem = { time: string; temp: number };

const hourly: HourItem[] = [
    { time: "15.00", temp: 19 },
    { time: "16.00", temp: 18 },
    { time: "17.00", temp: 18 },
    { time: "18.00", temp: 18 },
    { time: "19.00", temp: 17 },
    { time: "20.00", temp: 16 },
    { time: "21.00", temp: 20 },
    { time: "22.00", temp: 22 },
];

// 18°C and below → rain. Above 18°C → sunny/onboard cloud.
const iconForTemp = (temp: number) =>
    temp <= 18 ? homeImage.rainy : onBoardImage.rain;

export default function HomeScreen() {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    return (
        <View style={style.root}>
            <LinearGradient
                colors={["#1B1340", "#2E1F6E", "#5B3FB5", "#7758D1"]}
                style={StyleSheet.absoluteFill}
            />
            <SafeAreaView style={style.safe} >
                {/* ── Back button ── */}
                <TouchableOpacity style={style.backBtn} onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={26} color="white" />
                    <Text style={style.backText}>Back</Text>
                </TouchableOpacity>

                <ScrollView contentContainerStyle={style.container} >
                    <View style={style.headerIcon} >
                        <Image source={onBoardImage.rain} style={style.headerImage} resizeMode="contain" />
                    </View>

                    <Text style={style.temperature}>19°</Text>
                    <Text style={style.condition}>Precipitations</Text>
                    <Text style={style.range}>Max.: 24°   Min.: 18°</Text>

                    <View style={style.houseCard} >
                        <Image source={homeImage.house} style={style.houseImage} resizeMode="contain" />
                    </View>

                    <View style={style.bottomSection} >
                        <LinearGradient
                            colors={["#7758D1", "#8E6EDA", "#9B7DE0"]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 0, y: 1 }}
                            style={StyleSheet.absoluteFill}
                        />
                        <View style={style.dateRow} >
                            <Text style={style.dateText}>Today</Text>
                            <Text style={style.dateText}>July, 21</Text>
                        </View>

                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={style.hourlyRow}
                        >
                            {hourly.map((h) => (
                                <View key={h.time} style={style.hourItem} >
                                    <Text style={style.hourTemp}>{h.temp}°C</Text>
                                    <Image
                                        source={iconForTemp(h.temp)}
                                        style={[style.hourIcon, h.temp <= 18 && style.hourIconRainy]}
                                        resizeMode="contain"
                                    />
                                    <Text style={style.hourTime}>{h.time}</Text>
                                </View>
                            ))}
                        </ScrollView>
                    </View>
                </ScrollView>

                <View style={style.bottomNav} >
                    <Ionicons name="location-outline" size={28} color="white" />
                    <View style={style.navPlus} >
                        <Text style={style.navPlusIcon}>＋</Text>
                    </View>
                    <TouchableOpacity onPress={() => navigation.navigate('Forecast')}>
                        <Text style={style.navIcon}>☰</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </View>
    );
}

const style = StyleSheet.create({
    root: { flex: 1 },
    backBtn: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingTop: 10,
        paddingBottom: 4,
    },
    backText: {
        color: "white",
        fontSize: 16,
        marginLeft: 4,
    },
    safe: {
        flex: 1,
        width: "100%",
        maxWidth: 500,
        alignSelf: "center",
    },
    container: {
        alignItems: "center",
        paddingHorizontal: 24,
        paddingTop: 20,
        paddingBottom: 20,
    },
    headerIcon: {
        marginTop: 10,
        width: 160,
        height: 140,
        alignItems: "center",
        justifyContent: "center",
    },
    headerImage: {
        width: "100%",
        height: "100%",
    },
    temperature: {
        fontSize: 90,
        color: "white",
        fontWeight: "300",
        marginTop: -10,
    },
    condition: {
        fontSize: 22,
        color: "white",
        marginTop: 4,
    },
    range: {
        fontSize: 16,
        color: "white",
        marginTop: 6,
        opacity: 0.9,
    },
    houseCard: {
        width: "100%",
        height: 200,
        alignItems: "center",
        justifyContent: "flex-start",
        marginTop: 24,
        overflow: "hidden",
    },
    houseImage: {
        width: "80%",
        height: 340,
    },
    bottomSection: {
        width: "100%",
        marginTop: 20,
        paddingVertical: 18,
        paddingHorizontal: 16,
        borderRadius: 24,
        overflow: "hidden",
    },
    dateRow: {
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 4,
    },
    dateText: {
        color: "white",
        fontSize: 16,
        fontWeight: "600",
    },
    hourlyRow: {
        flexDirection: "row",
        marginTop: 14,
        paddingVertical: 4,
    },
    hourItem: {
        width: 90,
        alignItems: "center",
        overflow: "visible",
    },
    hourTemp: {
        color: "white",
        fontSize: 14,
        fontWeight: "600",
    },
    hourIcon: {
        width: 56,
        height: 56,
        marginVertical: 6,
    },
    hourIconRainy: {
        transform: [{ scale: 0.75 }],
    },
    hourTime: {
        color: "white",
        fontSize: 13,
        opacity: 0.9,
    },
    bottomNav: {
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        paddingVertical: 14,
        paddingHorizontal: 30,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: "rgba(255,255,255,0.2)",
    },
    navIcon: {
        fontSize: 26,
        color: "white",
    },
    navPlus: {
        width: 44,
        height: 44,
        borderRadius: 22,
        borderWidth: 2,
        borderColor: "white",
        alignItems: "center",
        justifyContent: "center",
    },
    navPlusIcon: {
        color: "white",
        fontSize: 22,
        fontWeight: "700",
    },
});
