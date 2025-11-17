import React from "react";

export default class Child1 extends React.Component {
    sendMessage = () => {
      
        this.props.onSend("Hello from Child1");
    };

    render() {
        
        return (
            <div >
                <h2>Child Component</h2>
                <button onClick={this.sendMessage}>Send Message to Parent</button>
            </div>
        );
    }
}