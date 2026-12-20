import { CartesianGrid, Legend, Line, LineChart, XAxis, YAxis } from 'recharts';
import type {ChartData} from "../../../../data/OpenWeather/ChartData.ts";

interface Props{
    chartDataList: ChartData[];
}

export default function WeatherChart({chartDataList}:Props){
    return (
        <LineChart style={{ width: '100%', aspectRatio: 1.618, maxHeight:"70vh", margin: 'auto' }} responsive data={chartDataList}>
            <CartesianGrid strokeDasharray="5 5" />
            <XAxis dataKey="dateTime" />
            <YAxis width="auto" />
            <Line type="monotone" dataKey="temperature" stroke="#7d74c9" />
            <Line type="monotone" dataKey="humidity" stroke = "#78ba8a" />
            <Legend position="bottom" offset={20} />

        </LineChart>
    );
}