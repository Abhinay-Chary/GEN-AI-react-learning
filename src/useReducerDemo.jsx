import { useReducer } from "react";



const users=[
    {id:1,name:"abhinay",score:0},
    {id:2,name:"shiva",score:0},
    {id:3,name:"pavan",score:0}
]
const reducer=(a,b)=>{

    switch(b.type){
        case "update_score":
            return a.map((user)=>{
                if(user.id===b.id){
                    return {...user,score:b.score+1}
                }
                return user;
            })
        default:
            return a;
    }
}
export function UseReducerDemo(){

    const[allUsers,updateUser]=useReducer(reducer,users);
    const shiva=(user)=>{
        updateUser({type:"update_score",id:user.id,score:user.score})
    }
    return(
        <>
        <div style={{border:"2px solid black"}}>
        {
            allUsers.map((user)=>{
return(
    <div key={user.id} 
    >
        <button onClick={() => shiva(user)}>{user.name}:</button>
        <label style={{paddingLeft:"20px"}}>{user.score}</label>
    </div>
)
            })
        }
        <div>

        </div>
</div>
        </>
    )



}