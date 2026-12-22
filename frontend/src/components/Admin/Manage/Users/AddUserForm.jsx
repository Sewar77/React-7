import {
  Box,
  Button,
  Container,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { Link } from "react-router-dom";
import { useAuth } from "../../../../Hooks/useAuth";
import { useUsers } from "../../../../Hooks/useUsers";
export default function AddUserForm({ setOpenAddForm }) {
  const { addNewUser } = useUsers();
  const [userData, setUserData] = useState({
    name: "sewar",
    email: "test@.com",
    password: "Sewar77@",
    role: "",
  });

  const handleSubmit = () => {
    addNewUser({ userData });
    setOpenAddForm(false);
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
          <Typography variant="h2">Add New User</Typography>
          <TextField
            label="Enter User Name"
            value={userData.name}
            onChange={(e) => setUserData({ ...userData, name: e.target.value })}
            required
          />
          <TextField
            label="Enter User Email"
            type="email"
            value={userData.email}
            onChange={(e) =>
              setUserData({ ...userData, email: e.target.value })
            }
            required
          />
          <TextField
            label="Enter User Password"
            type="password"
            value={userData.password}
            onChange={(e) =>
              setUserData({ ...userData, password: e.target.value })
            }
            required
          />
          <FormControl fullWidth>
            <InputLabel>Role</InputLabel>
            <Select
              value={userData.role}
              label="Role"
              onChange={(e) =>
                setUserData({ ...userData, role: e.target.value })
              }
            >
              <MenuItem value={"user"}>User</MenuItem>
              <MenuItem value={"admin"}>Admin</MenuItem>
            </Select>
          </FormControl>

          <Button
            type="submit"
            variant="contained"
            onClick={() => handleSubmit()}
          >
            Add User
          </Button>
        </Paper>
      </Container>
    </>
  );
}
