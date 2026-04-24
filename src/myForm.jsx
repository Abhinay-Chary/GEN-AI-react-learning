import { useState } from 'react'

export function MyForm({updatedValues}){
    const [formData, setFormData] = useState({name:"shiva",id:123})
    const handleOnChange=(evt,field)=>{
        setFormData({...formData, [field]: evt})
        console.log(formData);
    }
    const abc=(event)=>{
         event.preventDefault()
        updatedValues(formData);
    }
    return(
        <>
        <form onSubmit={abc}>
            <label>Name</label>
            <input type="text" name="name" value={formData.name || ''} onChange={(event) => handleOnChange(event.target.value,"name")}/>
            <label>id</label>
            <input type="number" name="id" value={formData.id || ''} onChange={(event) => handleOnChange(event.target.value,"id")} />
            <button type="submit" >Submit</button>
        </form>
        </>
    )
}