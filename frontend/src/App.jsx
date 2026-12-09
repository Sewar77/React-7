import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Register from "./components/Auth/Register";
import Login from "./components/Auth/Login";
import { Toaster } from "react-hot-toast";
function App() {
  return (
    <>
      <Toaster position="top-center" />
      {/* config */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;
