import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.png";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
  AiOutlineTwitter,
  AiFillInstagram,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I’m a Computer Science graduate (Cum Laude) from the <b className="purple">University of the Philippines</b> and a <b className="purple">DOST Scholar</b> with over 2 years of professional experience in <b className="purple">full-stack web development</b>, <b className="purple">front-end mobile app development</b>, <b className="purple">social media strategy</b>, and <b className="purple">data analysis</b>.
              <br />
              <br />On the tech side, I’ve built scalable, responsive websites and applications using <b className="purple">React.js</b>, <b className="purple">Next.js</b>, <b className="purple">Django</b>, <b className="purple">AWS</b>, <b className="purple">PHP</b>, <b className="purple">MySQL</b>, <b className="purple">HTML</b>, <b className="purple">CSS</b>, and <b className="purple">JavaScript</b>, and developed data visualizations with <b className="purple">QGIS</b>, <b className="purple">Python</b>, and <b className="purple">R</b>. 
              <br />
              <br />On the digital marketing side, I’ve managed multi-platform social media campaigns, from <b className="purple">content strategy</b> and <b className="purple">copywriting</b> to <b className="purple">analytics</b> and <b className="purple">optimization</b>, targeting diverse audiences, including Gen Z, and neutral mass audiences. I’ve also implemented funnel marketing strategies integrating websites, ads, and social media to drive conversions and community engagement.
              <br />
              <br />
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/deangeloenriquez"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/deangelo-enriquez"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
