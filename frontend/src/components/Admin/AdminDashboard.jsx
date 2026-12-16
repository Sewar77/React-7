import { Box, Typography } from "@mui/material";
import { useState } from "react";
import Sidebar from "../Admin/Sidebar/Sidebar";
export default function AdminDashboard() {
  return (
    <>
      {/* layout */}
      <Box sx={{ display: "flex", flexDirection: "row" }}>
        <Box sx={{ flex: 1 }}>
          <Sidebar />
        </Box>
        <Box sx={{ flex: 4, my: 4 }}>
          <Typography>hello admin</Typography>
        </Box>
      </Box>
    </>
  );
}
