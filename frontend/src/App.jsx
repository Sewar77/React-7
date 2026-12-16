import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Register from "./components/Auth/Register";
import Login from "./components/Auth/Login";
import { Toaster } from "react-hot-toast";
import Contact from "./components/Contact/Contact";
import AdminDashboard from "./components/Admin/AdminDashboard";
function App() {
  return (
    <>
      <Toaster position="top-center" />
      {/* config */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </>
  );
}

export default App;
