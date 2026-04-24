import { useEffect, useState } from "react";


export function UseFetch(){
 const[data,setData]=useState([]);
 useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/posts").then(x=>x.json()).then(y=>setData(y))
 },[])
    return(
        <div >
            <button>print to excel</button>
        <table border={1}>
            <tbody>
                <tr>
                    <th>ID</th>
                    <th>Title</th>
                </tr>
            {data.map((i)=>{
                return(
                    <tr key={i.id}>
                        <td>{i.id}</td>
                        <td>{i.title}</td>
                    </tr>
                )
            })}
            </tbody>
        </table>
        </div>
       
    )
}