import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./public/Home.jsx";
import ResumePage from "./public/resume.jsx";
import Projects from "./public/Projects.jsx";
import NavbarElement from "./public/NavbarElement.jsx";
import ScheduleMeeting from "./public/scheduleMeeting.jsx";
import QandA from "./public/Q&A.jsx";
import AboutMe from "./public/AboutMe.jsx";
import WIP from "./public/WIP.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router>
      <NavbarElement />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/projects" element={<WIP />} />
        <Route path="/schedule-meeting" element={<ScheduleMeeting />} />
        <Route path="/q-and-a" element={<QandA />} />
        <Route path="/about" element={<AboutMe />} />
      </Routes>
    </Router>
  </StrictMode>
);
