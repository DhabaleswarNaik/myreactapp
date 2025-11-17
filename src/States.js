import React from "react";

export default class StateComp extends React.Component {
    constructor() {
        super();
        this.state = {
            msg:"Welcome to PES"
        }
    }
    clickHandler = () => {
        this.setState({
            msg: "Thank You For coming to PES !!"
        })
    }
    render()
{
    return(
        <>
        <h1>{this.state.msg}</h1>
        <button onClick={this.clickHandler}>Change State</button>
        </>
    );
}   
}