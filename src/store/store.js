import { createSlice } from "@reduxjs/toolkit";


const abc= createSlice(
    {
        name:"counter",
        initialState:{value:{whiteApple:0,pineApple:0,redApple:0,strawberry:0,blueBerry:0,pomagranite:0,orange:0,potato:0,tomato:0,lemon:0,spinach:0,brinzal:0,onion:0}},
        reducers:{
            inc:(state,action)=>{state.value[action.payload] +=1;
                console.log(state,"abhi",action.payload)
} ,          dec:(state,action)=>{state.value[action.payload] -=1}
},
    }
)

export const {inc,dec}=abc.actions;
export default abc.reducer
