import headshot from "../assets/HeadshotZoomed.jpg";
import "./Home.css";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function Home() {
  return (
    <Container fluid className="home-container">
      <Row className="hero-section">
        <Col md={6} className="hero-text">
          <h1 className="title">Welcome to My Portfolio</h1>
          <p className="lead">
            Hi, I'm Nico Vazquez, a former Accenture software consultant
            specializing in healthcare technologies. Explore my work and get in
            touch!
          </p>
          <Button variant="primary" size="lg" href="/about">
            Learn More
          </Button>
        </Col>
        <Col md={6} className="hero-image">
          <img
            src={headshot}
            alt="Portfolio Hero"
            className="img-fluid rounded"
          />
        </Col>
      </Row>

      <Row className="features-section">
        <Col md={4}>
          <Card className="feature-card">
            <Card.Body>
              <Card.Title>Projects</Card.Title>
              <Card.Text>
                Check out my latest projects and case studies.
              </Card.Text>
              <Button
                variant="outline-primary"
                as={Link}
                to="/projects"
                onClick={() => window.scrollTo(0, 0)}
              >
                View Projects
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="feature-card">
            <Card.Body>
              <Card.Title>Skills</Card.Title>
              <Card.Text>
                Proficient in JavaScript, Python, SQL and more.
              </Card.Text>
              <Button
                variant="outline-primary"
                as={Link}
                to="/resume"
                onClick={() => window.scrollTo(0, 0)}
              >
                View Resume
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="feature-card">
            <Card.Body>
              <Card.Title>Contact</Card.Title>
              <Card.Text>Let's connect and discuss opportunities.</Card.Text>
              <Button
                variant="outline-primary"
                as={Link}
                to="/schedule-meeting"
                onClick={() => window.scrollTo(0, 0)}
              >
                Get in Touch
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Home;
