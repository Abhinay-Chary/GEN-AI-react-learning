import { configureStore } from "@reduxjs/toolkit";

import sss from "./store"

 export const myStore =configureStore({
     devTools: true  ,
    reducer:{
        counter:sss
    }
 })