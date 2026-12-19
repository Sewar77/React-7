import {
  Box,
  Button,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Modal,
  Select,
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
  const { users, deleteUser, updateUserRole } = useUsers();
  // console.log(users); // [] => map inside jsx
  const [openAddForm, setOpenAddForm] = useState(false);
  const [openModalConfirmDelete, setOpenModalConfirmDelete] = useState(false);
  const [userIdToDelet, setUserIdToDelete] = useState(null);
  const [userIdtoUpdate, setUserIdtoUpdate] = useState(null);
  console.log(userIdtoUpdate);
  const [newRole, setNewRole] = useState("");
  const handleSaveUpdate = () => {
    updateUserRole(userIdtoUpdate, newRole);
    setUserIdtoUpdate(null);
    setNewRole("");
  };
  {
    /* 
            read users => done
            update users
            delete => done
            add user => done
            CRUD => create-read-update-delete
            */
  }
  return (
    <>
      <Box>
        <Typography variant="h2">Manage Users</Typography>
        <Divider>Here to Manege Users</Divider>
        <Box
          sx={{
            textAlign: "justify",
            mx: 3,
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
        <Box sx={{ my: 5 }}>
          {openAddForm && <AddUserForm setOpenAddForm={setOpenAddForm} />}
        </Box>
        <TableContainer
          sx={{
            my: 4,
          }}
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {users.map((user, idx) => {
                const isUpdated = user.id === userIdtoUpdate;
                return (
                  <TableRow>
                    <TableCell>{idx + 1}</TableCell>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      {isUpdated ? (
                        <FormControl fullWidth>
                          <InputLabel>Role</InputLabel>
                          <Select
                            label="Role"
                            value={newRole}
                            onChange={(e) => setNewRole(e.target.value)}
                          >
                            <MenuItem value={"user"}>User</MenuItem>
                            <MenuItem value={"admin"}>Admin</MenuItem>
                          </Select>
                        </FormControl>
                      ) : (
                        user.role
                      )}
                    </TableCell>
                    <TableCell>
                      {isUpdated ? (
                        <>
                          <Button
                            variant="contained"
                            color="success"
                            onClick={() => handleSaveUpdate()}
                          >
                            Save
                          </Button>
                          <Button
                            variant="contained"
                            color="warning"
                            onClick={() => setUserIdtoUpdate(null)}
                          >
                            Cancel
                          </Button>
                        </>
                      ) : (
                        <Tooltip title="Edit User">
                          <Button
                            onClick={() => setUserIdtoUpdate(user.id)}
                            sx={{
                              mr: 2,
                            }}
                            variant="contained"
                            color="warning"
                          >
                            <EditIcon />
                          </Button>
                        </Tooltip>
                      )}
                      <Tooltip title="Delete User">
                        <Button
                          variant="contained"
                          color="error"
                          onClick={() => (
                            setOpenModalConfirmDelete(!openModalConfirmDelete),
                            setUserIdToDelete(user.id)
                          )}
                        >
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

      <Modal
        open={openModalConfirmDelete}
        onClose={() => setOpenModalConfirmDelete(false)}
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            bgcolor: "background.paper",
            border: "2px solid #000",
            borderRadius: 5,
            boxShadow: 24,
            p: 4,
          }}
        >
          <Typography variant="h6" component="h2">
            Confirm Delete
          </Typography>
          <Typography sx={{ mt: 2 }}>
            Are You Sure You Want to Delete This User?
          </Typography>
          <Button
            variant="contained"
            color="error"
            onClick={() => (
              deleteUser(userIdToDelet),
              setOpenModalConfirmDelete(false),
              setUserIdToDelete(null)
            )}
          >
            Delete
          </Button>
          <Button
            variant="contained"
            color="warning"
            onClick={() => (
              setOpenModalConfirmDelete(false),
              setUserIdToDelete(null)
            )}
          >
            Cancel
          </Button>
        </Box>
      </Modal>
    </>
  );
}
