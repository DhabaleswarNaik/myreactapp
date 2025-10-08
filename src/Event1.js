import React from "react";


export default class Event1 extends React.Component {
    constructor(){
        super();
        this.state={
            message:""
        }
    }
    handleSubmit=(event)=>{
        event.preventDefault();
        alert("Form Submitted");
        this.setState({
            message:"Thank you for submitting the form"
        })
    }
    render() {
        return (
            <>
                <h2>Form Handling in React</h2>
                <form onSubmit={this.handleSubmit}>
                   Name: <input type="text" placeholder="Enter your name" required />
                    <br /><br />
                   Course:<input type="text" placeholder="Enter your Course" required />
                    <br /><br />
                     <button type="submit">Submit</button>
                    <p>{this.state.message}</p>
                   
                </form>
            </>
        );
    }
}