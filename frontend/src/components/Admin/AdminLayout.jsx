import { Box, Typography } from "@mui/material";
import { useState } from "react";
import Sidebar from "../Admin/Sidebar/Sidebar";
import { Outlet } from "react-router-dom";
export default function AdminLayout() {
  const [open, setOpen] = useState(true);
  const handleToggle = () => {
    setOpen(!open);
  };
  return (
    <>
      {/* layout */}
      <Box sx={{ display: "flex",
         flexDirection: "row" }}>
        <Box sx={{ flex: 1 }}>
          {/* sidebar */}
          <Sidebar isOpen={open} 
          handleToggle={handleToggle} />
        </Box>
        <Box sx={{ flex: 4, my: 4 }}>
          {/* any other componnet */}
          <Outlet />
        </Box>
      </Box>
    </>
  );
}
