import { Container, Row, Col, Card } from "react-bootstrap";
import headshot from "../assets/HeadshotZoomed.jpg";

function AboutMe() {
  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <h1 className="text-center mb-4">About Me</h1>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col md={4} className="text-center mb-4">
          <img
            src={headshot}
            alt="Nico Vazquez"
            className="img-fluid rounded-circle"
            style={{ maxWidth: "300px" }}
          />
        </Col>
        <Col md={8}>
          <h2>Hi, I'm Nico Vazquez</h2>
          <p className="lead">
            A passionate software engineer with 3+ years of experience in
            consulting and healthcare technology.
          </p>
          <p>
            I'm a former Accenture software consultant specializing in backend
            development, healthcare tech, and data solutions. My expertise spans
            across JavaScript, Java, Python, and SQL, with hands-on experience
            in building scalable applications and optimizing complex data
            workflows.
          </p>
          <p>
            With an undergrad in Software Engineering, I bring a strong
            foundation in problem solving and modern development practices. I'm
            passionate about creating efficient, maintainable code and solving
            challenging technical problems.
          </p>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col>
          <h3 className="mb-3">My Journey</h3>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={6} className="mb-3">
          <Card>
            <Card.Body>
              <Card.Title>🎓 Education</Card.Title>
              <Card.Text>
                <strong>Bachelor of Science in Software Engineering</strong>
                <br />
                Quinnipiac University, Connecticut
                <br />
                Graduated: 2022
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} className="mb-3">
          <Card>
            <Card.Body>
              <Card.Title>💼 Professional Experience</Card.Title>
              <Card.Text>
                3+ years at Accenture, working on diverse projects ranging from
                healthcare integrations to data analytics platforms. I've
                progressed through various roles, from Customer Support Analyst
                to JavaScript Developer.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={6} className="mb-3">
          <Card>
            <Card.Body>
              <Card.Title>🚀 What I Do</Card.Title>
              <Card.Text>
                I specialize in building robust backend systems, communicating
                to various stakeholders, and developing data-driven solutions.
                I'm familiar with frameworks like React, Spring Boot, and tools
                like Mirth Connect for healthcare data exchange.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} className="mb-3">
          <Card>
            <Card.Body>
              <Card.Title>🎯 Interests & Hobbies</Card.Title>
              <Card.Text>
                When I'm not coding, I enjoy reading the Bible, playing guitar
                and serving my local church.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col>
          <Card className="bg-light">
            <Card.Body>
              <h4 className="mb-3">Let's Connect!</h4>
              <p>
                I'm always open to discussing new opportunities, interesting
                projects, or just chatting. Feel free to reach out through
                LinkedIn or send me a question through my Q&A page.
              </p>
              <p className="mb-0">
                <strong>Email:</strong> Nicovz2141@gmail.com
                <br />
                <strong>Phone Number:</strong> 914-441-3356
                <br />
                <strong>Location:</strong> New Jersey
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default AboutMe;
