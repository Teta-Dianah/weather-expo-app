import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { onBoardImage } from "../constants";

const weekDays = [
    { day: "Mon", temp: "19°C" },
    { day: "Tue", temp: "18°C" },
    { day: "Wed", temp: "18°C" },
    { day: "Thu", temp: "19°C" },
    { day: "Fri", temp: "20°C" },
    { day: "Sat", temp: "17°C" },
    { day: "Sun", temp: "22°C" },
];

export default function ForecastScreen() {
    const navigation = useNavigation();
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <View style={style.root}>
            <LinearGradient
                colors={["#1B1340", "#2E1F6E", "#5B3FB5", "#7758D1"]}
                style={StyleSheet.absoluteFill}
            />
            <SafeAreaView style={style.container}>

                {/* Back Button */}
                <TouchableOpacity style={style.backButton} onPress={() => navigation.goBack()}>
                    <Ionicons name="chevron-back" size={26} color="white" />
                    <Text style={style.backText}>Back</Text>
                </TouchableOpacity>

                <ScrollView showsVerticalScrollIndicator={false}>

                    {/* Header */}
                    <Text style={style.locationTitle}>North America</Text>
                    <Text style={style.locationRange}>Max: 24°  Min: 18°</Text>

                    {/* 7-Day Forecast Card */}
                    <View style={style.card}>
                        <LinearGradient
                            colors={["rgba(255,255,255,0.18)", "rgba(255,255,255,0.06)"]}
                            style={StyleSheet.absoluteFill}
                        />
                        <Text style={style.cardTitle}>7-Days Forecasts</Text>

                        <View style={style.forecastRow}>

                            {/* Left Arrow */}
                            <TouchableOpacity onPress={() => activeIndex > 0 && setActiveIndex(activeIndex - 1)}>
                                <Ionicons
                                    name="chevron-back"
                                    size={20}
                                    color={activeIndex > 0 ? "white" : "rgba(255,255,255,0.25)"}
                                />
                            </TouchableOpacity>

                            {/* Day Items */}
                            {weekDays.slice(activeIndex, activeIndex + 4).map((item, index) => (
                                <View key={index} style={style.dayItem}>
                                    <Text style={style.dayTemp}>{item.temp}</Text>
                                    <Image source={onBoardImage.rain} style={style.dayIcon} resizeMode="contain" />
                                    <Text style={style.dayLabel}>{item.day}</Text>
                                </View>
                            ))}

                            {/* Right Arrow */}
                            <TouchableOpacity onPress={() => activeIndex + 4 < weekDays.length && setActiveIndex(activeIndex + 1)}>
                                <Ionicons
                                    name="chevron-forward"
                                    size={20}
                                    color={activeIndex + 4 < weekDays.length ? "white" : "rgba(255,255,255,0.25)"}
                                />
                            </TouchableOpacity>

                        </View>
                    </View>

                    {/* Air Quality Card */}
                    <View style={style.card}>
                        <LinearGradient
                            colors={["rgba(255,255,255,0.18)", "rgba(255,255,255,0.06)"]}
                            style={StyleSheet.absoluteFill}
                        />
                        <View style={style.airQualityHeader}>
                            <View style={style.greenDot} />
                            <Text style={style.cardLabel}>AIR QUALITY</Text>
                        </View>
                        <Text style={style.airQualityValue}>3-Low Health Risk</Text>
                        <View style={style.seeMoreRow}>
                            <Text style={style.seeMoreText}>See more</Text>
                            <TouchableOpacity style={style.seeMoreButton}>
                                <Ionicons name="chevron-forward" size={14} color="white" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Sunrise and UV Index Cards */}
                    <View style={style.infoRow}>

                        <View style={[style.card, style.infoCard]}>
                            <LinearGradient
                                colors={["rgba(255,255,255,0.18)", "rgba(255,255,255,0.06)"]}
                                style={StyleSheet.absoluteFill}
                            />
                            <Text style={style.cardLabel}>SUNRISE</Text>
                            <Text style={style.infoValue}>5:28 AM</Text>
                            <Text style={style.infoSubText}>Sunset: 7:25 PM</Text>
                        </View>

                        <View style={[style.card, style.infoCard]}>
                            <LinearGradient
                                colors={["rgba(255,255,255,0.18)", "rgba(255,255,255,0.06)"]}
                                style={StyleSheet.absoluteFill}
                            />
                            <Text style={style.cardLabel}>UV INDEX</Text>
                            <Text style={style.infoValue}>4</Text>
                            <Text style={style.infoSubText}>Moderate</Text>
                        </View>

                    </View>

                </ScrollView>

                {/* Bottom Navigation */}
                <View style={style.bottomNav}>
                    <Text style={style.navIcon}>☰</Text>
                </View>

            </SafeAreaView>
        </View>
    );
}

const style = StyleSheet.create({
    root: {
        flex: 1,
    },
    container: {
        flex: 1,
        width: "100%",
        maxWidth: 500,
        alignSelf: "center",
        paddingHorizontal: 16,
    },

    // Back Button
    backButton: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
    },
    backText: {
        color: "white",
        fontSize: 16,
        marginLeft: 4,
    },

    // Header
    locationTitle: {
        fontSize: 20,
        fontWeight: "700",
        color: "white",
        textAlign: "center",
    },
    locationRange: {
        fontSize: 13,
        color: "rgba(255,255,255,0.75)",
        textAlign: "center",
        marginTop: 2,
        marginBottom: 16,
    },

    // Card
    card: {
        borderRadius: 20,
        overflow: "hidden",
        padding: 14,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.12)",
    },
    cardTitle: {
        fontSize: 14,
        fontWeight: "700",
        color: "white",
        marginBottom: 14,
    },
    cardLabel: {
        fontSize: 10,
        fontWeight: "700",
        color: "rgba(255,255,255,0.6)",
        letterSpacing: 1.2,
    },

    // Forecast Row
    forecastRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    dayItem: {
        flex: 1,
        alignItems: "center",
    },
    dayTemp: {
        fontSize: 12,
        color: "white",
        fontWeight: "600",
        marginBottom: 4,
    },
    dayIcon: {
        width: 40,
        height: 40,
        marginVertical: 4,
    },
    dayLabel: {
        fontSize: 12,
        color: "rgba(255,255,255,0.8)",
        marginTop: 4,
    },

    // Air Quality
    airQualityHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 6,
    },
    greenDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: "#4CAF50",
        marginRight: 6,
    },
    airQualityValue: {
        fontSize: 18,
        fontWeight: "700",
        color: "white",
        marginTop: 4,
    },
    seeMoreRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 10,
    },
    seeMoreText: {
        color: "rgba(255,255,255,0.8)",
        fontSize: 13,
    },
    seeMoreButton: {
        width: 26,
        height: 26,
        borderRadius: 13,
        backgroundColor: "rgba(255,255,255,0.2)",
        alignItems: "center",
        justifyContent: "center",
    },

    // Sunrise and UV Cards
    infoRow: {
        flexDirection: "row",
        gap: 10,
    },
    infoCard: {
        flex: 1,
    },
    infoValue: {
        fontSize: 24,
        fontWeight: "700",
        color: "white",
        marginTop: 8,
    },
    infoSubText: {
        fontSize: 12,
        color: "rgba(255,255,255,0.7)",
        marginTop: 4,
    },

    // Bottom Navigation
    bottomNav: {
        alignItems: "center",
        paddingVertical: 14,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: "rgba(255,255,255,0.2)",
    },
    navIcon: {
        fontSize: 26,
        color: "white",
    },
});
