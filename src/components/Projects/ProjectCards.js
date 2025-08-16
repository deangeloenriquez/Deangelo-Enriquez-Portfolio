import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { CgWebsite } from "react-icons/cg";
import { CgFileDocument } from "react-icons/cg";
import { CgLink } from "react-icons/cg";

function ProjectCards(props) {
  return (
    <Card className="project-card-view">
      <Card.Img variant="top" src={props.imgPath} alt="card-img" />
      <Card.Body>
        <Card.Title className="mb-4">{props.title}</Card.Title>
        <Card.Text style={{ textAlign: "justify" }}>
          {props.description}
        </Card.Text>
        {"\n"}
        {"\n"}
        
        {/* If the component is not a Blog then, then it will render the below component  */}

        {!props.isDoc && !props.isWeb &&(
          <Button variant="primary" href={props.demoLink} target="_blank">
          <CgWebsite /> &nbsp;
          {"Demo"}
          </Button>
        )}

        {/* If the component has a documentation, then it will render the below component  */}

        {props.isDoc && !props.isWeb && (
          <Button
            variant="primary"
            href={props.docLink}
            target="_blank"
            className="mx-2"
          >
            <CgFileDocument /> &nbsp;
            {"Documentation"}
          </Button>
        )}

        {props.isWeb && (
          <Button
            variant="primary"
            href={props.webLink}
            target="_blank"
            className="mx-2"
          >
            <CgLink /> &nbsp;
            {"Visit"}
          </Button>
        )}
      </Card.Body>
    </Card>
  );
}
export default ProjectCards;
