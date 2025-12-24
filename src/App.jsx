import { BrowserRouter, Routes, Route } from "react-router-dom";

import AppNavbar from "./pages/Navbar/AppNavbar";
import Home from "./pages/Home/Home";
import Coding from "./pages/Coding/Coding";
import CodingSolve from "./pages/CodingSolve/CodingSolve";
import About from "./pages/About/About";
import MCQs from "./pages/MCQs/MCQs";

export default function App() {
  return (
    <BrowserRouter>
      <AppNavbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/coding" element={<Coding />} />
        <Route path="/coding/:id" element={<CodingSolve />} />
        <Route path="/about" element={<About />} />
        <Route path="/mcqs" element={<MCQs />} />
      </Routes>
    </BrowserRouter>
  );
}
