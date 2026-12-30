import { Box, Button, List, ListItem, ListItemButton } from "@mui/material";
import { useAuth } from "../../../Hooks/useAuth";
import { useNavigate } from "react-router-dom";
import CategoryIcon from "@mui/icons-material/Category";
import DashboardIcon from "@mui/icons-material/Dashboard";
import GroupIcon from "@mui/icons-material/Group";
import MessageIcon from "@mui/icons-material/Message";
import ExtensionIcon from "@mui/icons-material/Extension";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonIcon from "@mui/icons-material/Person";
import ReorderIcon from "@mui/icons-material/Reorder";
import PeopleIcon from "@mui/icons-material/People";
export default function Sidebar({ isOpen, handleToggle }) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  return (
    <>
      <Box
        sx={{
          position: "fixed",
          width: isOpen ? "300px" : "90px",
          bgcolor: "#301934",
          height: "100vh",
          overflowY: "scroll",
          color: "white",
          fontSize: "24px",
          fontWeight: "bold",
          textAlign: isOpen ? "left" : "center",
        }}
      >
        <Button onClick={() => handleToggle()}>
          <ReorderIcon />
        </Button>
        <List>
          {isOpen && (
            <ListItem>
              <ListItemButton onClick={() => navigate("/admin/dashboard")}>
                Dashboard
              </ListItemButton>
            </ListItem>
          )}
          <ListItem>
            {isOpen ? (
              <>
                <PeopleIcon />
                <ListItemButton onClick={() => navigate("/admin/manage/users")}>
                  Manage Users
                </ListItemButton>
              </>
            ) : (
              <>
                <PeopleIcon />
              </>
            )}
          </ListItem>
          <ListItem>
            {isOpen ? (
              <>
                <ExtensionIcon />
                <ListItemButton
                  onClick={() => navigate("/admin/manage/products")}
                >
                  Manage Products
                </ListItemButton>
              </>
            ) : (
              <>
                <ExtensionIcon />
              </>
            )}
          </ListItem>
          <ListItem>
            {isOpen ? (
              <>
                <MessageIcon />
                <ListItemButton
                  onClick={() => navigate("/admin/manage/messages")}
                >
                  Manage Messages
                </ListItemButton>
              </>
            ) : (
              <>
                <MessageIcon />
              </>
            )}
          </ListItem>
          <ListItem>
            {isOpen ? (
              <>
                <PersonIcon />
                <ListItemButton onClick={() => navigate("/admin/profile")}>
                  Manage Profile
                </ListItemButton>
              </>
            ) : (
              <>
                <PersonIcon />
              </>
            )}
          </ListItem>
          <ListItem>
            {isOpen ? (
              <>
                <PersonIcon />
                <ListItemButton onClick={() => navigate("/")}>
                  View Website
                </ListItemButton>
              </>
            ) : (
              <>
                <PersonIcon />
              </>
            )}
          </ListItem>
          <ListItem>
            {isOpen ? (
              <>
                <LogoutIcon />
                <ListItemButton onClick={() => logout()}>Logout</ListItemButton>
              </>
            ) : (
              <>
                <LogoutIcon />
              </>
            )}
          </ListItem>
        </List>
      </Box>
    </>
  );
}
