import React from 'react'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Container from 'react-bootstrap/Container';
import FloatingLabel from 'react-bootstrap/FloatingLabel';

function Contact() {
  return (
    <>
    <div className="mx-4 my-5" id="contacts">
      <Row className="d-flex justify-content-center">

        <Col className="col-12 col-md-6">
        <Container className="shadow-lg d-flex flex-column gap-4 p-3">
          <FloatingLabel controlId="floatingPassword" label="Your Name">
        <Form.Control type="password" placeholder="....." />
        </FloatingLabel>
        <FloatingLabel controlId="floatingPassword" label="Phone">
        <Form.Control type="password" placeholder="...." />
        </FloatingLabel>
        <FloatingLabel controlId="floatingPassword" label="Message">
        <Form.Control type="password" placeholder="...." />
        </FloatingLabel>

        <div className="d-flex justify-content-center align-items-center ">
          <button className="btn btn-primary px-4">Connect</button>
        </div>


        </Container>
        </Col>

        <Col className="mt-5 d-flex flex-column justify-content-center align-items-center">
        <h3>Talk With Me</h3>
        <a href="tel:59957093">4799049797XXXX</a>
        <a href="mailto:shahilcp66@gmail.com">shahilcp@gmail.com</a><br></br>
        <a href="" download>Download</a>

        </Col>

      </Row>
    </div>
    </>
  )
}

export default Contact