import {
  Box,
  Button,
  Container,
  Divider,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { Link } from "react-router-dom";
import { useAuth } from "../../Hooks/useAuth";
export default function Register() {
  const { register } = useAuth(); // import register from useauth
  // 1- state to store the data
  const [userData, setUserData] = useState({
    // init values
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  // debug

  const handleSubmit = () => {
    // register logic

    register({ userData }); // call the function
    // reset
    // setUserData({
    //   name: "",
    //   email: "",
    //   password: "",
    //   confirmPassword: "",
    // });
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
          <Typography variant="h2">Sign Up</Typography>

          <Divider>start your journy</Divider>

          {/* inputs */}
          <TextField
            label="Enter Your Name"
            value={userData.name}
            onChange={(e) => setUserData({ ...userData, name: e.target.value })}
            required
          />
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
          <TextField
            label="Confirm Your  Password"
            type="password"
            value={userData.confirmPassword}
            onChange={(e) =>
              setUserData({ ...userData, confirmPassword: e.target.value })
            }
            required
          />
          <Button
            type="submit"
            variant="contained"
            onClick={() => handleSubmit()}
          >
            Register
          </Button>
          <Box>
            <Typography>
              Already have account? <Link to={"/login"}>Login</Link>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </>
  );
}
