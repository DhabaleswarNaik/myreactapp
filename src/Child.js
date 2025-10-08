import React from 'react';


export default class Child extends React.Component{
    render(){
        return(
            <>
            <div>
                <h1>Hello My Name is {this.props.name} and my age is {this.props.age}</h1>
            </div>
            <h1>{this.props.children}</h1>
            
            </>)
    }
}

