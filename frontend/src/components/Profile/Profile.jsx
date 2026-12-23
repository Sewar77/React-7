import {
  Avatar,
  Box,
  Button,
  Container,
  Paper,
  Typography,
} from "@mui/material";
import { useAuth } from "../../Hooks/useAuth";
import { useState } from "react";
import Header from "../Layout/Header";
export default function Profile() {
  const { currentUser } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  return (
    <>
      {currentUser.role === "user" && <Header />}
      <Container
        sx={{
          my: 4,
        }}
      >
        <Box
          sx={{ my: 4 }}
          component={Paper}
          elevation={4}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            alignItems: "center",
            justifyContent: "center",
            p: 4,
          }}
        >
          <Typography variant="h3" sx={{ my: 2 }}>
            My Inofrmation
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: 2,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Avatar
              sx={{
                bgcolor: "green",
              }}
            >
              {currentUser.name[0]}
            </Avatar>
            <Typography variant="body2">
              {currentUser.name.toUpperCase()}
            </Typography>
          </Box>
          <Typography>{currentUser.email}</Typography>
          <Typography>{currentUser.role}</Typography>
          <Button variant="contained" color="success">
            Change
          </Button>
        </Box>
        <Box
          sx={{ my: 4, py: 5 }}
          component={Paper}
          elevation={4}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            alignItems: "center",
            justifyContent: "center",
            p: 4,
          }}
        >
          <Typography variant="h3" sx={{ my: 2 }}>
            My Password
          </Typography>

          <Typography>
            {showPassword ? currentUser.password : "***********"}
          </Typography>
          <Button variant="contained" color="success">
            Change
          </Button>
          <Button
            variant="contained"
            color="warning"
            onClick={() => setShowPassword(!showPassword)}
          >
            Show
          </Button>
        </Box>
      </Container>
    </>
  );
}
