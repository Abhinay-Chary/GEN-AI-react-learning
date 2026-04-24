
import React from "react"
import EB from "./errorBoundary"
export function ErrorBoundaryDemo(){
    return(
        <>
        <EB>
            <div>
                <h1>this is error boundary demo page</h1>
            </div>
            <ErrorBoundaryDemo1></ErrorBoundaryDemo1>
        </EB>
        </>
    )
}

export function ErrorBoundaryDemo1(){
  throw new Error("this is an error")
}