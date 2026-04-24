import { useState } from "react";
import {C2} from "./c2";
export function C1({fromchildtoparent}){
    const [inputval,setinputvalue] = useState(0)
    const shiva=()=>{
        fromchildtoparent(Number(inputval)+1);
        setinputvalue(Number(inputval)+1)
    }
    return(
        <div>
            <h1>Component 1</h1>
            <input value={inputval} type="number" onChange={(event)=>setinputvalue(event.target.value)}></input>
            <button onClick={shiva}>to component 3</button>
            <C2/>
        </div>
    )
}