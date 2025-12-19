import { useState } from "react";
import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from "react-bootstrap/DropdownButton";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import ListGroup from "react-bootstrap/ListGroup";
import Form from "react-bootstrap/Form";
import Badge from "react-bootstrap/Badge";
import ButtonGroup from "react-bootstrap/ButtonGroup";

function ResumePage() {
  const skills = [
    "Java",
    "JavaScript",
    "Python",
    "SQL",
    "AWS",
    "React",
    "CSS",
    "HTML",
    "Spring Boot",
    "GitHub",
    "Mirth Connect",
    "Power BI",
    "Pandas",
    "Open3D",
    "Jupyter Notebooks",
    "Git",
    "Jira",
    "DAX",
    "Power Query",
    "API Integration",
    "Agile Methodologies",
    "Documentation",
    "Customer Support",
    "Troubleshooting",
    "Incident Resolution",
    "Issue Triage",
  ];
  const [selectedSkill, setSelectedSkill] = useState("");

  const experiences = [
    {
      title: "JavaScript Developer",
      company: "Accenture, Morristown NJ",
      dates: "July 2025 - December 2025",
      responsibilities: [
        "Led the migration of legacy data workflows using Oracle SQL and JavaScript, optimizing process speeds by 55%",
        "Collaborated with backend teams to extend Mirth Connect API functionality for enhanced integration capabilities.",
        "Contributed internal tools and new product features to support broader development initiatives",
        "Developed java application Java Spring Boot to extract data from excel file and send to API as an object",
        "Applied JavaScript expertise to improve system design and interoperability",
        "Developed front end webpage to display data from SQL using JavaScript and Mirth Connect",
      ],
      skills: [
        "JavaScript",
        "Jira",
        "API Integration",
        "Git",
        "Agile Methodologies",
        "Java",
        "Spring Boot",
        "SQL",
        "GitHub",
        "HTML",
        "CSS",
        "HL7",
        "Mirth Connect",
        "Documentation",
      ],
    },
    {
      title: "SQL Analyst",
      company: "Accenture, Florham Park NJ",
      dates: "November 2024 - December 2024",
      responsibilities: [
        "Documented and analyzed complex SQL queries resulting in quicker lookups for source of truth",
        "Developed Power BI dashboards to support client in driving data points",
      ],
      skills: ["SQL", "Documentation", "Power BI", "DAX"],
    },
    {
      title: "Python Developer",
      company: "Accenture, Florham Park NJ",
      dates: "September 2024",
      responsibilities: [
        "Developed automated data workflows leveraging Python, Pandas, and SQL for data manipulation and reporting.",
        "Implemented GitHub Organizations for streamlined change management and version control.",
        "Structured and exported data to CSV for downstream analysis and visualization.",
        "Utilized Open3D and Jupyter Notebooks to visualize and manipulate 3D point cloud data for research and prototyping",
      ],
      skills: [
        "Python",
        "Pandas",
        "Open3D",
        "Jupyter Notebooks",
        "GitHub",
        "Git",
      ],
    },
    {
      title: "JavaScript Developer",
      company: "Accenture, Florham Park NJ",
      dates: "October 2023 - May 2024",
      responsibilities: [
        "Designed and implemented JavaScript-based error-handling mechanisms to enhance reliability of data processing workflows.",
        "Integrated HL7 messaging formats to parse and convert healthcare data for improved interoperability.",
        "Conducted client meetings, maintained documentation, and ensured development traceability",
      ],
      skills: [
        "JavaScript",
        "Jira",
        "API Integration",
        "Git",
        "Agile Methodologies",
        "GitHub",
        "HL7",
        "Mirth Connect",
        "Documentation",
      ],
    },
    {
      title: "Customer Support Analyst",
      company: "Accenture, Florham Park NJ",
      dates: "May 2023 - October 2023",
      responsibilities: [
        "Triaged a growing volume of customer tickets, identifying trends and prioritizing critical issues during post-COVID surge.",
        "Maintained top-tier performance, consistently ranked among the top 10 performers over an 8+ month period.",
        "Improved customer satisfaction by streamlining ticket handling and providing proactive support strategies.",
      ],
      skills: [
        "Customer Support",
        "Troubleshooting",
        "Incident Resolution",
        "Issue Triage",
      ], // No matching
    },
  ];

  const [selectedSkills, setSelectedSkills] = useState([]);

  const handleSkillChange = (skill) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const filteredExperiences =
    selectedSkills.length > 0
      ? experiences.filter((exp) =>
          selectedSkills.some((skill) => exp.skills.includes(skill))
        )
      : experiences;

  return (
    <div className="resume-container">
      <div className="d-flex justify-content-between align-items-start mb-4">
        <div>
          <h1>Nico Vazquez - Resume</h1>
          <Button
            variant="primary"
            href="/NicoVazquezResume.pdf"
            download
            className="mt-2"
          >
            Download PDF
          </Button>
        </div>
        <div className="filter-section">
          <h2>Filter Experience by Skills</h2>
          <div className="d-flex align-items-center mb-2">
            <Dropdown className="me-2">
              <Dropdown.Toggle variant="outline-secondary" id="dropdown-basic">
                Select Skills ({selectedSkills.length} selected)
              </Dropdown.Toggle>
              <Dropdown.Menu>
                {skills.map((skill, index) => (
                  <Dropdown.Item
                    key={index}
                    as="div"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Form.Check
                      type="checkbox"
                      id={`skill-${index}`}
                      label={skill}
                      checked={selectedSkills.includes(skill)}
                      onChange={() => handleSkillChange(skill)}
                    />
                  </Dropdown.Item>
                ))}
              </Dropdown.Menu>
            </Dropdown>
            <Button
              variant="outline-danger"
              onClick={() => setSelectedSkills([])}
            >
              Clear
            </Button>
          </div>
          {selectedSkills.length > 0 && (
            <div className="mt-2">
              <strong>Selected Skills:</strong>
              {selectedSkills.map((skill) => (
                <Badge key={skill} bg="secondary" className="me-2">
                  {skill}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Contact Information */}
      <Card className="mb-4">
        <Card.Header>Contact Information</Card.Header>
        <Card.Body>
          <p>
            <strong>Name:</strong> Nicolas Vazquez
          </p>
          <p>
            <strong>Email:</strong> Nicovz2141@gmail.com
          </p>
          <p>
            <strong>Phone:</strong> 914-441-3356
          </p>
          <p>
            <strong>LinkedIn:</strong>{" "}
            <a
              href="https://www.linkedin.com/in/nicovz21/"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/nicovz21
            </a>
          </p>
        </Card.Body>
      </Card>

      {/* Professional Summary */}
      <Card className="mb-4">
        <Card.Header>Professional Summary</Card.Header>
        <Card.Body>
          <p>
            Software Engineer with 3+ years of consulting experience delivering
            backend, integration, and data solutions using Java, Python, and
            JavaScript. AWS Certified Cloud Practitioner with hands-on
            experience in data workflows, API integrations, and system
            interoperability. Trained in Technical Architecture, SAP, and Power
            BI, with a strong foundation in SQL, data modeling, and cloud-based
            applications.
          </p>
        </Card.Body>
      </Card>

      {/* Education */}
      <Card className="mb-4">
        <Card.Header>Education</Card.Header>
        <ListGroup variant="flush">
          <ListGroup.Item>
            <strong>Bachelor of Science in Software Engineering</strong>
            <br />
            Quinnipiac University, CT
            <br />
            2022
          </ListGroup.Item>
          {/* Add more education items as needed */}
        </ListGroup>
      </Card>

      {/* Work Experience */}
      <Card className="mb-4">
        <Card.Header>Work Experience</Card.Header>
        <ListGroup variant="flush">
          {filteredExperiences.map((exp, index) => (
            <ListGroup.Item key={index}>
              <strong>{exp.title}</strong> - {exp.company}
              <br />
              {exp.dates}
              <br />
              <ul>
                {exp.responsibilities.map((resp, i) => (
                  <li key={i}>{resp}</li>
                ))}
              </ul>
            </ListGroup.Item>
          ))}
        </ListGroup>
      </Card>

      {/* Skills */}
      <Card className="mb-4">
        <Card.Header>Skills</Card.Header>
        <Card.Body>
          <h5>Technical Skills</h5>
          <p>
            JavaScript, Java, Python, SQL, React, AWS, CSS, HTML, Spring Boot,
            Mirth Connect, Power BI, DAX, Pandas, Open3D,Git, GitHub, Power
            Query, Jupyter Notebooks, Jira, API Integration
          </p>
          <h5>Soft Skills</h5>
          <p>
            Agile Methodologies, Documentation, Customer Support,
            Troubleshooting, Incident Resolution, Issue Triage
          </p>
        </Card.Body>
      </Card>
    </div>
  );
}

export default ResumePage;
