import { useContext } from "react"
import { userContext } from "./context"

export function C3(){
    const values= useContext(userContext);
    console.log(values);
    return(
        <div>
            <h1>component 3</h1>
            <label>value from component one :</label>
            <label>{values}</label>
            
        </div>
    )
}