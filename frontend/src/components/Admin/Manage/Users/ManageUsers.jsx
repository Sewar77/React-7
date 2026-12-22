import {
  Box,
  Button,
  Divider,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import { useUsers } from "../../../../Hooks/useUsers";
import EditIcon from "@mui/icons-material/Edit";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";

import { useState } from "react";
import AddUserForm from "./AddUserForm";
export default function ManageUsers() {
  const { users } = useUsers();
  const [openAddForm, setOpenAddForm] = useState(false);
  return (
    <>
      <Box>
        <Typography variant="h2">Manage Users</Typography>
        <Divider>Here to manage all users</Divider>
        <Box
          sx={{
            textAlign: "left",
          }}
        >
          <Tooltip title="Add New User">
            <Button
              variant="contained"
              color="info"
              onClick={() => setOpenAddForm(!openAddForm)}
            >
              <PersonAddAlt1Icon />
            </Button>
          </Tooltip>
        </Box>
        <Box>
          {openAddForm && <AddUserForm setOpenAddForm={setOpenAddForm} />}
        </Box>
        {/* table */}
        <TableContainer sx={{ my: 5, width: "90%" }} component={Paper}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            {/* jsx */}
            <TableBody>
              {users.map((user, idx) => {
                return (
                  <TableRow>
                    <TableCell>{idx + 1}</TableCell>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.role}</TableCell>
                    <TableCell>
                      <Tooltip title="Edit User">
                        <Button
                          variant="contained"
                          color="warning"
                          sx={{ mr: 2 }}
                        >
                          <EditIcon />
                        </Button>
                      </Tooltip>
                      <Tooltip title="Delete User">
                        <Button variant="contained" color="error">
                          <PersonRemoveIcon />
                        </Button>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}
