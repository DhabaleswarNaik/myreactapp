import React from "react";
import Child1 from "./CallbackChild";
import Child2 from "./Child2";

export default class Parent1 extends React.Component {
     
    constructor() {
        super();
        this.state = {
            parentMsg: "Waiting for message from Child1"
        };
    }

    receiveMessage = (message) => {
        this.setState({ parentMsg: message });  //data coming from child saved here
    };

    render() {
        return (
            <div >
                <h1>Parent Component</h1>
                <Child1
                    onSend={this.receiveMessage}
                    
                />
                <Child2 data={this.state.parentMsg}/>
            </div>
        );
    }
}