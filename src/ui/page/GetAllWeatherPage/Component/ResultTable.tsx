import {Table} from "react-bootstrap";
import ResultTableRow from "./ResultTableRow.tsx";
import type {ForecastDto} from "../../../../data/OpenWeather/ForecastType.ts";

interface Props{
    forecastDto:ForecastDto
}

export default function ResultTable({forecastDto}:Props){
    return (
        <Table striped bordered hover variant = "dark">
            <thead>
            <tr>
                <th>Date</th>
                <th>Time</th>
                <th>Temperature(Min/Max)</th>
                <th>Humidity(%)</th>
                <th>Weather</th>

            </tr>
            </thead>
            <tbody>
            {
                forecastDto.list.map((listItem)=>(
                    <ResultTableRow
                        key = {listItem.dt}
                        listItem ={listItem}
                    />
                ))
            }
            </tbody>
        </Table>
    )
}