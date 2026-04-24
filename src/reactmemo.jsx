import React, { useState } from "react";

    const ABC= React.memo(({onClick, text})=>{
   
return(
   
        <button onClick={onClick}>{text} button111</button>
  
)
})
export function ReactMemo(){
    const [b1,ub1]=useState(0);
    const [b2,ub2]=useState(0);
    const updatevalue1=()=>ub1(b1+1);
    const updatevalue2=()=>{
        console.log("button clicked 2");
        ub2(b2+1);
    }

    console.log("main");
    return (
        <div>
        <ABC onClick={updatevalue1} text="btn1">button:1--{b1}</ABC>
        <ABC onClick={updatevalue2} text="btn2">button:2--{b2}</ABC>
        </div>
    )
}
