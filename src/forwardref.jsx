import { useRef,forwardRef } from "react"

// const MyInput=forwardRef((props,ref)=>{
//    return <input ref={ref} {...props}/>
// })
export function ForwardRef(){

    const myref=useRef();
    const focusme=()=>{
        console.log(myref)
        myref.current.focus();
    }
    return(
        <div>
            <div>
                <input ref={myref}  />
                <button onClick={focusme}>Focus Input</button>
            </div>
        </div>
    )
}