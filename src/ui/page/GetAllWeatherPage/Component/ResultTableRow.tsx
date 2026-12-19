import { format } from "date-fns";
import type {ListItem} from "../../../../data/OpenWeather/ForecastType.ts";

interface Props{
    listItem:ListItem
}

export default function ResultTableRow({listItem}:Props){
    return(
        <tr className="align-middle">
            <td>{format(new Date(listItem.dt*1000),"dd/MM/yyyy")}</td>
            <td>{format(new Date(listItem.dt*1000),"HH:mm:ss")}</td>
            <td>{listItem.main.temp_min}/{listItem.main.temp_max}</td>
            <td>{listItem.main.humidity}</td>
            <td><img width = {64} className = "bg-transparent"
                     src={`https://openweathermap.org/payload/api/media/file/${listItem.weather[0].icon}.png`}
                     alt={`${listItem.weather[0].description}`}/></td>

        </tr>
    )
}