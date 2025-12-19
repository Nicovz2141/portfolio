import { Container, Row, Col } from "react-bootstrap";

function WIP() {
  return (
    <Container className="py-5">
      <Row
        className="justify-content-center text-center"
        style={{ minHeight: "60vh" }}
      >
        <Col md={8} className="d-flex flex-column justify-content-center">
          <div style={{ fontSize: "5rem" }}>🚧</div>
          <h1 className="display-4 mb-4">Under Construction</h1>
          <p className="lead text-muted">
            This page is currently being built. Check back soon for updates!
          </p>
        </Col>
      </Row>
    </Container>
  );
}

export default WIP;
