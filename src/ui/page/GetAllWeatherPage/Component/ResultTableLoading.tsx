import {Table} from "react-bootstrap";
import ResultTableRowLoading from "./ResultTableRowLoading.tsx";

export default function ResultTableLoading(){
    return(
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
                Array.from({length:40}).map(()=>(
                    <ResultTableRowLoading/>

                ))
            }
            </tbody>
        </Table>
    )
}