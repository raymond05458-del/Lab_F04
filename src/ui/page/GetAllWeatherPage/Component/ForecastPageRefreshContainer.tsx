import "./ForecastPageRefreshContainer.css";

export default function ForecastPageRefreshContainer(){
    return(
        <div className= "d-flex">
        <div className="text-white me-2">
            Last Update Time:<br/>
            15/12/2026 10:30:00
        </div>
        <div id="refresh-btn">
        </div>
        </div>
    )
}