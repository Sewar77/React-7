import {
  Box,
  Button,
  Container,
  Divider,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useAuth } from "../../Hooks/useAuth";
import { useState } from "react";

export default function Login() {
  const { login } = useAuth();
  const [userData, setUserData] = useState({
    // init values

    email: "",
    password: "",
  });
  const handleLogin = () => {
    login(userData);
  };
  return (
    <>
      <Container sx={{ my: "auto" }}>
        <Paper
          elevation={4}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
            p: 4,
          }}
        >
          <Typography variant="h2">Sign In</Typography>

          <Divider>Continue your journy</Divider>

          {/* inputs */}
          <TextField
            label="Enter Your Email"
            type="email"
            value={userData.email}
            onChange={(e) =>
              setUserData({ ...userData, email: e.target.value })
            }
            required
          />
          <TextField
            label="Enter Your Password"
            type="password"
            value={userData.password}
            onChange={(e) =>
              setUserData({ ...userData, password: e.target.value })
            }
            required
          />
          <Button variant="contained" onClick={() => handleLogin()}>
            Login
          </Button>
          <Box>
            <Typography>
              You dont have account?
              <Link to={"/register"}>Register</Link>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </>
  );
}
