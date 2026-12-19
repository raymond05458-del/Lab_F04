import ForecastPageRefreshContainer from "./ForecastPageRefreshContainer.tsx";

export default function ForecastPageHeader(){
    return(
        <div>
            <div className="d-flex justify-content-between mt-3">
            <h1 className="text-white"> 5 Day / 3 Hour Forecast</h1>
                <ForecastPageRefreshContainer/>
            </div>
            <h2 className="fw-Light fst-italic text-white-50">Hong Kong</h2>
        </div>
    )
}