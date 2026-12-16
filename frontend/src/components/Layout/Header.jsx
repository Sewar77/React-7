import {
  AppBar,
  Box,
  MenuItem,
  MenuList,
  Toolbar,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
export default function Header() {
  const navigate = useNavigate();
  return (
    <>
      <AppBar
        sx={{
          bgcolor: "rgba(102, 29, 26, 0.77)",
          position: "static",
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            p: 2,
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",

              alignItems: "center",
              gap: 3,
            }}
          >
            <Box
              width={"70px"}
              height={"70px"}
              component={"img"}
              src="../../../public/download.png"
              sx={{
                borderRadius: 3,
              }}
            />
            <Typography variant="h3">Resturant</Typography>
          </Box>

          <Box>
            <MenuList
              sx={{
                display: "flex",
                flexDirection: "row",
                p: 2,
              }}
            >
              <MenuItem onClick={() => navigate("/")}>Home</MenuItem>
              <MenuItem onClick={() => navigate("/login")}>Login</MenuItem>
              <MenuItem onClick={() => navigate("/register")}>
                Register
              </MenuItem>
              <MenuItem>Products</MenuItem>
              <MenuItem>Menu</MenuItem>
              {/* use the route */}
              <MenuItem onClick={() => navigate("/contact-us")}>
                Contact
              </MenuItem>
            </MenuList>
          </Box>
        </Toolbar>
      </AppBar>
    </>
  );
}
