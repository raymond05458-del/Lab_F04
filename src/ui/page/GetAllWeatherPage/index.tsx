import {Container} from "react-bootstrap";
import ResultTable from "./Component/ResultTable.tsx";
import ForecastPageHeader from "./Component/ForecastPageHeader.tsx";
import {useEffect, useState} from "react";
import type {ForecastDto} from "../../../data/OpenWeather/ForecastType.ts";
import mockData from "./response.json";

export default function GetAllWeatherPage(){
    const [forecastDto, setforecastDto] = useState<ForecastDto | undefined>(undefined)

    useEffect(()=> {
        const fetchForecastDto = () => {
            setforecastDto(mockData);
        }
        fetchForecastDto();
    },[]);

return(
    <Container>
        <ForecastPageHeader/>
        {
            forecastDto &&
            <ResultTable forecastDto = {forecastDto}/>
        }


    </Container>
)
}