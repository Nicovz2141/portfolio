import { Container, Row, Col } from "react-bootstrap";

function ScheduleMeeting() {
  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col lg={10} xl={8}>
          <div className="text-center mb-4">
            <h1>Schedule a Meeting</h1>
            <p className="lead">
              Let's discuss your project or opportunity. Choose a time that
              works best for you.
            </p>
          </div>

          {/* Calendly Embed */}
          <div className="calendly-embed">
            <iframe
              src="https://calendly.com/nicovz2141/30min"
              width="100%"
              height="600"
              frameBorder="0"
              title="Schedule a Meeting"
            ></iframe>
          </div>

          <div className="text-center mt-4">
            <p className="text-muted">
              If the calendar doesn't load, you can also{" "}
              <a
                href="https://calendly.com/your-calendly-username"
                target="_blank"
                rel="noopener noreferrer"
              >
                schedule directly on Calendly
              </a>
              .
            </p>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default ScheduleMeeting;
