import React from "react";

export default class EB extends React.Component{

    constructor(props){
        super(props);
        this.state={hasError:false}
    }
    static getDerivedStateFromError(error){
        return {hasError:true};
    }
    componentDidCatch(error, info){
        console.log("error caught in error boundary", error, info);
    }
    render(){
        if(this.state.hasError){
            return <h1> something went wrong this is error boundary component</h1>
        }
        return this.props.children;
    }
    
}