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

export default function Login() {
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
          <TextField label="Enter Your Email" type="email" />
          <TextField label="Enter Your Password" type="password" />
          <Button variant="contained">Login</Button>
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
