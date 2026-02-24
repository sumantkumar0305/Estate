import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import ReportIcon from "@mui/icons-material/Report";

import { Link } from "react-router-dom";

const drawerWidth = 240;

const Sidebar = ({ role }) => {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: "border-box",
          background: "#0f172a",
          color: "white"
        },
      }}
    >
      <Toolbar>
        <Typography variant="h6">Estate System</Typography>
      </Toolbar>

      <List>
        <ListItem disablePadding>
          <ListItemButton component={Link} to={role === "admin" ? "/admin" : "/faculty"}>
            <ListItemIcon><DashboardIcon sx={{ color: "white" }} /></ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton component={Link} to="/complaints">
            <ListItemIcon><ReportIcon sx={{ color: "white" }} /></ListItemIcon>
            <ListItemText primary="Complaints" />
          </ListItemButton>
        </ListItem>

        {role === "admin" && (
          <ListItem disablePadding>
            <ListItemButton component={Link} to="/users">
              <ListItemIcon><PeopleIcon sx={{ color: "white" }} /></ListItemIcon>
              <ListItemText primary="Users" />
            </ListItemButton>
          </ListItem>
        )}
      </List>
    </Drawer>
  );
};

export default Sidebar;