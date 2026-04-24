import { useEffect, useState } from "react";
// import { UsecallbackDemoComp } from "./UsecallbackDemoComp";



export function UsecallbackDemo(){
    const [inc,setInc]=useState(1);
    const [bool,setbool]=useState(false);
     
    const getTableData=()=>{
        return [inc,inc+1,inc+2];
    }
    const dynamicStyle={
        color: bool ? "green" : "red",
        backgroundColor: bool ? "lightgreen" : "lightcoral"
    };
  
    return(
        <div style={dynamicStyle}>
            <input
             value={inc} 
             type="number"
              onChange={(x)=>setInc(parseInt(x.target.value))}/>
            <button  onClick={()=>setbool(x=>!x)}>toggle theme</button>
            
            {/* <UsecallbackDemoComp getTableData={getTableData}/> */}
           
            
        </div>   
    )
}