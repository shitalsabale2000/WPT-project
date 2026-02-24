import React from 'react'
import { Col, Row } from 'react-bootstrap'
import "../Styles/Styles/Dashboard.css";
export function Footer() {
  return ( 
    <div id='footer'>
      <Row>
        <Col lg={3}>
            <h1>FitSync</h1>
        </Col>
        <Col lg={3}>
        <span>Contact:- 3208284022</span>
        </Col>
        <Col lg={3}>
        <span>Email:- fitsync@gmail.com</span>
        </Col>
        
      </Row>
    </div>
  )
}
