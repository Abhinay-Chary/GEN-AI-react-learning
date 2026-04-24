import { Link, Outlet } from "react-router-dom";



export function RoutesDemo(){

    return(
        <>
        <h1>this is routes demo page</h1>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center"}}>
        <button style={{width:"100px"}}>
            <Link to="/routes/child1">child1</Link>
        </button>
        <button style={{width:"100px"}}>
            <Link to="/routes/child2">child2</Link>
        </button>
        </div>
        <Outlet></Outlet>
        </>
    )
}