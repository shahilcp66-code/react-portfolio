import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';


function Project(){
  const myprojects=[
    {
    title:"student management",
    description:"hbrghg uefgdsn jbdug hf uefgu b jefiuw",
    image:"/projects/Daredevil Born Again.jpg"
    },
    {
    title:"spideman management",
    description:"save people",
    image:"/projects/Miles Morales Spider Man.jpg"
    },
    {
    title:"car management",
    description:"sale",
    image:"/projects/Forza Horizon Toyota Gr Red Sports Car.jpg"
    },
    {
    title:"panda management",
    description:"gef iiue. fb9eg j bfug8",
    image:"/projects/Kung Fu Panda Po Movie Poster.jpg"
    },

  ]
  return (
    <>
    <div className="mx-3" id="projects">
      <h3 className="text-center text-primary-emphasis mt-5">My works</h3>
      <Row className="mt-5">
        {
          myprojects.map((pro)=>(
            <Col className="mb-3">
        <Card style={{ width: '100%' }} id="card">
      <Card.Img variant="top" src={pro.image} />
      <Card.Body>
        <Card.Title>{pro.title}</Card.Title>
        <Card.Text>
          {pro.description}
        </Card.Text>
        <Button variant="primary">View</Button>
      </Card.Body>
        </Card>
        </Col>

          ))
        }
        
      </Row>
    </div>
    </>
  )
}

export default Project