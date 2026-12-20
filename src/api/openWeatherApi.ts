import axios from "axios";
import type {ForecastDto} from "../data/OpenWeather/ForecastType.ts";

export async function getForecastDto(){
    try{
    const response = await axios.get<ForecastDto>("https://api.openweathermap.org/data/2.5/forecast?id=1819730&units=metric&appid=95dda4e2e6afe0b9ca8374ad575fa92d");
    return response.data;
    }catch (e){
        console.error(e);
        throw e;
    }
}