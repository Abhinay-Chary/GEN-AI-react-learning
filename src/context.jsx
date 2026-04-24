import { createContext, useState } from "react";
import { C1 } from "./c1";
import { UseFetch } from "./useFetch";
export const userContext= createContext()

export function ContextDemo(){
  const [data,setData]=useState("abhi")
  const callUseFetch=()=>{alert("aaa");const data=UseFetch();console.log(data)}
  const [obj,setObj] = useState([{name:"abhi",id:1},{name:"abhinay",id:2}])
  const [val,setval] = useState(0);
    const updateValue=(v)=>{
console.log(v)
setval(v)
    }
    return(
      <div>
        <button onClick={callUseFetch}>usefetch</button>
        < userContext.Provider value={val}>
        <div>
          <C1 fromchildtoparent={updateValue} />
        </div>
        </userContext.Provider>
        </div>
    )
}