import {Container} from "react-bootstrap";
import ResultTable from "./Component/ResultTable.tsx";
import ForecastPageHeader from "./Component/ForecastPageHeader.tsx";
import {useEffect, useState} from "react";
import type {ForecastDto} from "../../../data/OpenWeather/ForecastType.ts";
import {getForecastDto} from "../../../api/openWeatherApi.ts";
import ResultTableLoading from "./Component/ResultTableLoading.tsx";
import ErrorContainer from "./Component/ErrorContainer.tsx";
import WeatherChart from "./Component/WeatherChart.tsx";
import {format} from "date-fns";
import type {ChartData} from "../../../data/OpenWeather/ChartData.ts";

export default function GetAllWeatherPage(){
    const [forecastDto, setforecastDto] = useState<ForecastDto | undefined>(undefined);
    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);
    const [lastUpdateTime, setLastUpdateTime] = useState<Date | undefined>(undefined)
    const handleRefresh =async ()=>{
        try{
            setIsLoading(true);
            setforecastDto(undefined);
            setLastUpdateTime(undefined);
            const responseData = await getForecastDto();
            setforecastDto(responseData);
            setLastUpdateTime(new Date());
        }catch{
            setIsError(true);
        }finally {
            setIsLoading(false);
        }
    }

    useEffect(()=> {
        const fetchForecastDto = async () => {
            try{
            const responseData = await getForecastDto();
            setforecastDto(responseData);
            setLastUpdateTime(new Date());
            }catch{
                setIsError(true);
            }finally {
                setIsLoading(false);
            }
        }
        void fetchForecastDto();
    },[]);

return(
    <Container>
        <ForecastPageHeader
        lastUpdateTime ={lastUpdateTime}
        handleRefresh={handleRefresh}/>
        {
            isLoading &&
            <ResultTableLoading/>
        }
        {
            isError &&
            <ErrorContainer/>
        }
        {
            forecastDto &&
            <>
            <WeatherChart
            chartDataList={
                forecastDto.list.map((listItem):ChartData =>(
            {
                dateTime: format(new Date(listItem.dt*1000),"dd/MM/yyyy HH:mm:ss"),
                temperature: listItem.main.temp,
                humidity: listItem.main.humidity
            }
                ))
            }
            />
            <ResultTable forecastDto = {forecastDto}/>
            </>
        }


    </Container>
)
}