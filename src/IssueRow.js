import React from "react";
import PropTypes from 'prop-types';
export default function IssueRow (props) {
    
        return (
            <tr style={props.rowStyle}>
                <td style={props.cellStyle}>{props.issue_id}</td>
                <td style={props.cellStyle}>{props.issue_title}</td>
                <td style={props.cellStyle}>{props.issue_status}</td>
                <td style={props.cellStyle}>{props.issue_owner}</td>
                <td style={props.cellStyle}>{props.issue_effort}</td>
                <td style={props.cellStyle}>{props.issue_created.toDateString()}</td>
            </tr>
        );
    }