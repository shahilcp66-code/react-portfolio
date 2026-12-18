import React from 'react'
import ProgressBar from 'react-bootstrap/ProgressBar';
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'

function Skills() {
  return (
    <>
    <div className="mt-4 mx-4" id="skills">
      <Row>
        <Col classname="d-flex justify-content-center flex-column">
        <span>html</span>
          <ProgressBar now={60} label="90%" variant='dark'/>
        <span>Css</span>
          <ProgressBar now={60} label="90%" variant='dark'/>
        </Col>
        <Col>
        <span>React</span>
          <ProgressBar now={60} label="90%" variant='dark'/>
        <span>Bootstrap</span>
          <ProgressBar now={60} label="90%" striped variant='dark'/>

        </Col>
      </Row>
    </div>

    </>
  )
}

export default Skills