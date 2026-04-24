import { useState } from "react"
import { useNavigate } from "react-router-dom"
import * as XLSX from "xlsx"
// const apiUrl = "/api";
 
const apiUrl ="https://original-1.onrender.com"
export function LoginComponent(){
    const navigate= useNavigate();
    const [data,setData]=useState();
 const handleupload=(e)=>{
    console.log(e);
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.readAsArrayBuffer(file);
        reader.onload=(evt)=>{
const buffer = evt.target.result;
const workbook = XLSX.read(buffer,{type:"buffer"});
const sheetName= workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];
const parsedData = XLSX.utils.sheet_to_json(sheet)
console.log(parsedData)
            setData(parsedData)
        }

    
 }
    const[values,setValues]=useState({userName:"user",password:"user"})
    const updateValues=(value,key)=>{
        setValues({...values,[key]:value})
    }
    const navigateToFile=()=>{ navigate("/cartApp",{state:data})}
    const abhi=()=>callLogin(values?.userName, values?.password,navigate,data)
    return(
        <>
        <div>
            <form onSubmit={(e)=>{e.preventDefault();abhi()}}>
                <div style={{display:"flex",flexDirection:"column",gap:"10px",alignItems:"center",justifyContent:"center"}}>
                <div style={{display:"flex",alignItems:"flex-start"}}>
                <label style={{width:"120px"}} >User name</label>
                <input id="userName" value={values?.userName||""} onChange={(evt)=>updateValues(evt.target.value,"userName")}/>
                </div>
                <div style={{display:"flex",alignItems:"flex-start",justifyContent:"flex-start"}}>
                <label style={{width:"120px"}} >Password</label>
                <input id="password" value={values?.password||""} onChange={(evt)=>updateValues(evt.target.value,"password")}/>
                </div>
                <button type="submit">Login</button>
                </div>
                <input type="file" onChange={handleupload} accept=".xlsx, xls"/>
                <button onClick={navigateToFile}>navigate to file view</button>
            </form>
        </div>
        </>
    )
}
export async function callLogin(userName, password, navigate,data) {
 const res = await  fetch(`${apiUrl}/login`, {
    method: "POST", // Specify the method,
    headers:{
        "content-type":"application/json"
    },
    body: JSON.stringify({name: userName, password:password }), // Convert data object to a string
  });
  if(res.ok){
    console.log(res);
    const a= await res.json();
    console.log(a);
    if(a.message==="userExists"){
        const getfruits= await fetch(`${apiUrl}/getFruits`);
        const total = await getfruits.json();
        console.log(total);
       navigate('/viewItems',{state:total})

    }
    
  }
  else {
    console.log("not a user")
  }
}