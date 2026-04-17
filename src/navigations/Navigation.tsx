import { createNativeStackNavigator } from "@react-navigation/native-stack";
import OnBoardScreen from "../screens/onBoard.screen";
import HomeScreen from "../screens/home.screen";
import ForecastScreen from "../screens/forecast.screen";

export type RootStackParamList = {
    OnBoard: undefined;
    Home: undefined;
    Forecast: undefined;
};

export default function Navigation() {
    const Stack = createNativeStackNavigator<RootStackParamList>();
    return (<Stack.Navigator screenOptions={{ headerShown: false }} >
        <Stack.Screen name="OnBoard" component={OnBoardScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Forecast" component={ForecastScreen} />
    </Stack.Navigator>)
}
