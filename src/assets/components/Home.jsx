import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import profile from '../Max Stranger Things Season Textless Poster.jpg'
import About from './About'

function Home() {
  return (
    <>
    <Container>
      <Row className="mt-5" id="home">
        <Col className="d-flex flex-column justify-content-center align-items-center">
            <h1>MOHAMMED SHAHIL CP</h1>
            <h3>SOFTWARE DEVELOPER</h3>
            <About/>
            <button className="btn btn-primary px-5 bg-secondary">Contact Me</button>
        </Col>
        <Col className="d-flex flex-column justify-content-center align-items-center">
            <img src={profile} alt="" className='border rounded-circle' width={'300px'} height={"300px"} id="image"></img>
        </Col>
      </Row>
    </Container>
    </>
  )
}

export default Home