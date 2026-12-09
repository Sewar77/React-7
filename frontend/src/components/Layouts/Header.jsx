import {
  AppBar,
  Box,
  IconButton,
  Menu,
  MenuItem,
  MenuList,
  Toolbar,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
// component
export default function Header() {
  const navigate = useNavigate();
  return (
    <>
      <AppBar
        sx={{
          bgcolor: "rgba(5, 32, 152, 0.34)",
          p: 2,
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="h3">Store</Typography>
          <Box>
            <MenuList
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                fontSize: "30px",
              }}
            >
              <MenuItem
                sx={{
                  fontSize: "30px",
                  borderRadius: 3,
                }}
                onClick={() => navigate("/")}
              >
                Home
              </MenuItem>
              <MenuItem
                sx={{
                  fontSize: "30px",
                  borderRadius: 3,
                }}
                onClick={() => navigate("/login")}
              >
                Login
              </MenuItem>
              <MenuItem
                sx={{
                  fontSize: "30px",
                  borderRadius: 3,
                }}
                onClick={() => navigate("/register")}
              >
                Register
              </MenuItem>
              <MenuItem
                sx={{
                  fontSize: "30px",
                  borderRadius: 3,
                }}
              >
                Contact
              </MenuItem>
            </MenuList>
          </Box>
        </Toolbar>
      </AppBar>
    </>
  );
}
