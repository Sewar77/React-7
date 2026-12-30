import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Register from "./components/Auth/Register";
import Login from "./components/Auth/Login";
import { Toaster } from "react-hot-toast";
import Contact from "./components/Contact/Contact";
import AdminDashboard from "./components/Admin/AdminDashboard";
import AdminLayout from "./components/Admin/AdminLayout";
import Sidebar from "./components/Admin/Sidebar/Sidebar";
import ManageUsers from "./components/Admin/Manage/Users/ManageUsers";
import ManageProducts from "./components/Admin/Manage/Products/ManageProducts";
import Profile from "./components/Profile/Profile";
import ManageMessages from "./components/Admin/Manage/Messages/ManageMessages";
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
        <Route path="/profile" element={<Profile />} />

        {/* admin routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index path="dashboard" element={<AdminDashboard />} />
          <Route path="manage/users" element={<ManageUsers />} />
          <Route path="manage/products" element={<ManageProducts />} />
          <Route path="manage/messages" element={<ManageMessages />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
