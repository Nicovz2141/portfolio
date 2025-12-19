import { useState, useRef } from "react";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import emailjs from "@emailjs/browser";

function QandA() {
  const formRef = useRef();
  const [email, setEmail] = useState("");
  const [title, setTitle] = useState("");
  const [question, setQuestion] = useState("");
  const [status, setStatus] = useState(null); // 'success', 'error', or null

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus(null);

    // Replace these with your EmailJS credentials
    const serviceID = "service_3ovsrm5";
    const templateID = "template_oxmmsxo";
    const publicKey = "SlIL961orivQCjZW7";

    const templateParams = {
      from_email: email,
      title: title,
      message: question,
      to_email: "Nicovz2141@gmail.com", // Your email
    };

    emailjs.send(serviceID, templateID, templateParams, publicKey).then(
      (response) => {
        console.log("SUCCESS!", response.status, response.text);
        setStatus("success");
        setEmail("");
        setTitle("");
        setQuestion("");
      },
      (error) => {
        console.log("FAILED...", error);
        setStatus("error");
      }
    );
  };

  return (
    <>
      <h1>Send a question</h1>
      {status === "success" && (
        <Alert variant="success" dismissible onClose={() => setStatus(null)}>
          Your question has been sent successfully!
        </Alert>
      )}
      {status === "error" && (
        <Alert variant="danger" dismissible onClose={() => setStatus(null)}>
          Failed to send your question. Please try again.
        </Alert>
      )}
      <Form onSubmit={handleSubmit} ref={formRef}>
        <InputGroup className="mb-3">
          <InputGroup.Text id="basic-addon1">@</InputGroup.Text>
          <Form.Control
            type="email"
            placeholder="Your email"
            aria-label="Your email"
            aria-describedby="basic-addon1"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </InputGroup>
        <InputGroup className="mb-3">
          <Form.Control
            type="text"
            placeholder="Subject/Title"
            aria-label="Subject"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </InputGroup>
        <InputGroup className="mb-3">
          <Form.Control
            as="textarea"
            rows={3}
            placeholder="Ask a question here"
            aria-label="Ask a question here"
            aria-describedby="basic-addon2"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            required
          />
        </InputGroup>
        <Button
          variant="outline-info"
          type="submit"
          id="button-addon1"
          size="lg"
        >
          Submit
        </Button>
      </Form>
    </>
  );
}

export default QandA;
