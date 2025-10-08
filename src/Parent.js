import React from "react";
import Child from "./Child.js";

export default function Parent() {
    return (
        <div>
            <h1>This is the Parent Component</h1>
            <Child name="PES" age={50}>
                <p>This is a child prop</p>
            </Child>
        </div>
    );
}


// export default class Parent extends React.Component{
//     render(){
//         return(
//             <div style={{border:"2px solid blue",display:"inline-block"}}>
//             <h1>This is the Parent Component</h1>
//             <Child name="John" age={30}>
//                 <p>This is a child prop</p>
//             </Child>
//             </div>
//         )
//     }
// }