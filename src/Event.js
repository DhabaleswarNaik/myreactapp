import React from "react";

export function ClickHandler() {
  function DEMO() {

    alert("Function Button Clicked");
  }
  return (
    <>
    <h2>Function Component</h2>
      <button onClick={DEMO}>Click Me</button>
    </>
  );
}

export class Event extends React.Component {
  display() {
    alert("Class Button Clicked");
  }
  render() {
    return (
      <>
      <h2>Class Component</h2>
        <button onClick={this.display}>Click Me</button>
      </>
    );
  }
}
