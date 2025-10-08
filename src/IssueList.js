import React from "react";
import IssueRow from "./IssueRow.js";
import {ClickHandler,Event} from "./Event.js";

//array of issues
const issue=[
  {id:1,title:"Error in console",status:"Inactive",owner:"Alias",effort:5,created:new Date("2025-01-15")},
  {id:2,title:"Missing bottom border on panel",status:"Active",owner:"Ravan",effort:14,created:new Date("2025-01-16")},
  {id:3,title:"Runtime Error in Line 100",status:"Active",owner:"Johnny",effort:10,created:new Date("2025-01-16")}
]

export class IssueTable extends React.Component {
  render() {
    const rowStyle = {border: "1px solid silver", padding: 4};
    const cellStyle = {border: "1px solid silver", padding: 4};
    
    const issueRows = issue.map(function(issue){
      return (
        <IssueRow 
          key={issue.id} 
          issue_id={issue.id} 
          issue_title={issue.title} 
          issue_status={issue.status} 
          issue_owner={issue.owner} 
          issue_effort={issue.effort} 
          issue_created={issue.created}
          rowStyle={rowStyle}
          cellStyle={cellStyle}
        />
      );
    });

    return (
      <table style={{borderCollapse: "collapse"}}>
        <thead>
          <tr>
            <th style={cellStyle}>ID</th>
            <th style={cellStyle}>Title</th>
            <th style={cellStyle}>Status</th>
            <th style={cellStyle}>Owner</th>
            <th style={cellStyle}>Effort</th>
            <th style={cellStyle}>Created</th>
          </tr>
        </thead>
        <tbody>
          {issueRows}
        </tbody>
      </table>
    );
  }
}
// ... other imports and components

export default class IssueList extends React.Component {
  render() {
    return (
      <div >
        <h1>Issue Tracker </h1>
      
        <br />
        <IssueTable />
        <ClickHandler />
        <Event/>
      </div>
    );
  }
}