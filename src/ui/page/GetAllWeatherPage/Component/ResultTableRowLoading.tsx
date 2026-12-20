import {Placeholder} from "react-bootstrap";

export default function ResultTableRowLoading(){
    return(
        <tr className ="align-middle">
            <td>
                <Placeholder as ="p" animation="glow">
                    <Placeholder xs={12}/>
                </Placeholder>
            </td>
            <td>
                <Placeholder as ="p" animation="glow">
                    <Placeholder xs={12}/>
                </Placeholder>
            </td>
            <td>
                <Placeholder as ="p" animation="glow">
                    <Placeholder xs={12}/>
                </Placeholder>
            </td>
            <td>
                <Placeholder as ="p" animation="glow">
                    <Placeholder xs={12}/>
                </Placeholder>
            </td>
            <td>
                <img
                    width={64}
                        className = "bg-transparent"
                        src = {`https://images.unsplash.com/photo-1607434472257-d9f8e57a643d?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D`}
                        />
            </td>







        </tr>
    )
}