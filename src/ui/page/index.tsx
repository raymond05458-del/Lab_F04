import {Container} from "react-bootstrap";
import ResultTable from "./GetAllWeatherPage/Component/ResultTable.tsx";
import ForecastPageHeader from "./GetAllWeatherPage/Component/ForecastPageHeader.tsx";

export default function GetAllWeatherPage(){
return(
    <Container>
        <ForecastPageHeader/>
        <ResultTable/>

    </Container>
)
}