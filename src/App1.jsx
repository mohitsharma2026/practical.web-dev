import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Task2 from "./components/Task2";
import About from './components/About';
import Contact from './components/Contact';
import Task1 from "./components/Task1";

const Home = () => {
  return (
    <div>
      <h1>Home Page</h1>
    </div>
  );
};

const App1 = () => {
  return (
    <Router>
      <Task2 /> 

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Task1" element={<Task1 />} />
      </Routes>
    </Router>
  );
};

export default App1;