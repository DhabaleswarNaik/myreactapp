import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));

// If you want to see your JSX examples, you can render them like this:
// const e1=<h1>Hello MCA . This is my first JSX</h1>
// root.render(e1);

// const e2=<h1>Welcome to university</h1>//JSX
// root.render(e2);

// const name="MCA";
// const el3=<h1>Welcome to PES university{name}</h1>
// root.render(el3);//expression

// //MULTILINE JSX
// const list =(
//   <ul>
//     <li>Apple</li>
//     <li>Mango</li>
//     <li>Orange</li>
//   </ul>
// );
// root.render(list);

// //One Top LEVEL Element
// const demo = <div>
//   <p>Hello</p>
//   <p>MCA</p>
// </div>

// const demo1 = <>
//   <p>Hello</p>
//   <p>MCA</p>
// </>

// //Conditions In JSX 
// let x=10;
// let names="";
// if(x>50){
//   names="Hello";
// }
// else{
//   names="Hiiii";
// }
// const last = <h1>{names}</h1>
// root.render(last);

// //Ternary Operator
// let y=10;
// const condition=<h1>{(x>50)?"Hello":"Hii"}</h1>
// root.render(condition);

// Render your main App component to see the IssueTable
root.render(<App />);