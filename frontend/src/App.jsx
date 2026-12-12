import Contact from "./components/Contact/Contact";
import Header from "./components/Layout/Header";
import Home from "./Pages/Home";
import { Route, Routes } from "react-router-dom";
function App() {
  // js
  return (
    <>
      <Routes>
        {/* decleration routes */}
        <Route path="/" element={<Home />} />
        <Route path="/contact-us" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;

// components based archetecture => cba
