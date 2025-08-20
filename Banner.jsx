import React from 'react'
import './banner.css'
import { Col, Container, Row } from 'react-bootstrap'
import Ban from "../../assets/Ban.png"


const Banner = () => {
  return (
    <div className='banner'>
        <Container>
            <Row>
               <Col lg={5}>
               <div>
                <h1> Building stellar websites for early startups</h1>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
                <div className=''>
                    <a className='common-button' href="#">View our work</a>
                    <a className='icon-button' href="#">View our work</a>
                </div>
                
               </div>
               </Col>
               <Col lg={6}>
               <img src={Ban} alt="" />
               </Col>
            </Row>
        </Container>

    </div>
  )
}

export default Banner