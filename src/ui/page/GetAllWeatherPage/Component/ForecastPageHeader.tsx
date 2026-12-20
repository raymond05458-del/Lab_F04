import ForecastPageRefreshContainer from "./ForecastPageRefreshContainer.tsx";

interface Props{
    lastUpdateTime:Date| undefined;
    handleRefresh:()=> void;
}

export default function ForecastPageHeader({lastUpdateTime,handleRefresh}:Props){
    return(
        <div>
            <div className="d-flex justify-content-between mt-3">
            <h1 className="text-white"> 5 Day / 3 Hour Forecast</h1>
                <ForecastPageRefreshContainer
                lastUpdateTime={lastUpdateTime}
                handleRefresh={handleRefresh}
                />
            </div>
            <h2 className="fw-Light fst-italic text-white-50">Hong Kong</h2>
        </div>
    )
}