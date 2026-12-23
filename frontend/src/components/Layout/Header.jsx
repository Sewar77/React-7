import {
  AppBar,
  Box,
  MenuItem,
  MenuList,
  Toolbar,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Hooks/useAuth";
export default function Header() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  console.log(currentUser);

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
              {currentUser.role === "admin" && (
                <MenuItem onClick={() => navigate("/admin/dashboard")}>
                  Dashboard
                </MenuItem>
              )}
              <MenuItem onClick={() => navigate("/")}>Home</MenuItem>
              {Object.keys(currentUser).length === 0 ? (
                <>
                  <MenuItem onClick={() => navigate("/login")}>Login</MenuItem>
                  <MenuItem onClick={() => navigate("/register")}>
                    Register
                  </MenuItem>
                </>
              ) : (
                <>
                  {" "}
                  <MenuItem onClick={() => navigate("/login")}>Logout</MenuItem>
                  <MenuItem onClick={() => navigate("/login")}>Cart</MenuItem>
                  <MenuItem onClick={() => navigate("/profile")}>
                    Profile
                  </MenuItem>
                </>
              )}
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
