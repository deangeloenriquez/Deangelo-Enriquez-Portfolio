import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">Deangelo Enriquez </span>
            from <span className="purple">Pampanga, Philippines.</span>
            <br /><br />
            I am formerly employed as a Legislative Staff (Web Developer/Data Analyst/Social Media Manager) at the Senate of the Philippines, under the Office of Senator Francis "Tol" N. Tolentino (SFNT). 
            <br />
            <br />
            Apart from coding, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Frisbee
            </li>
            <li className="about-activity">
              <ImPointRight /> Collecting Pokemon Cards
            </li>
            <li className="about-activity">
              <ImPointRight /> DJing
            </li>
            <li className="about-activity">
              <ImPointRight /> Running and Working Out
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Innovation distinguishes between a leader and a follower."{" "}
          </p>
          <footer className="blockquote-footer">Steve Jobs, Apple</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
