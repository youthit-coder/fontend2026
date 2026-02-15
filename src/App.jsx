import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Students from "./components/Students.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      <Routes>
        {/* Home / Students page */}
        <Route path="/" element={<Students />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;