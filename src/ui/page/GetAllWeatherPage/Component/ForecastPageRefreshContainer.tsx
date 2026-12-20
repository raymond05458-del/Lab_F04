import "./ForecastPageRefreshContainer.css";
import {format} from "date-fns";

interface Props{
    lastUpdateTime: Date | undefined
    handleRefresh: ()=>void
}

export default function ForecastPageRefreshContainer({lastUpdateTime,handleRefresh}:Props){
    return(
        <div className= "d-flex">
        <div className="text-white me-2">
            Last Update Time:<br/>
            {
                lastUpdateTime?
                    format(lastUpdateTime,"dd/MM/yyyy HH:mm:ss")
                    : "Loading......"
            }
        </div>
        <div id="refresh-btn"
        onClick ={lastUpdateTime && handleRefresh}>
        </div>
        </div>
    )
}